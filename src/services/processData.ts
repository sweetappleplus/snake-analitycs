//@ts-nocheck
import { checkContractEvents } from './checkContractEvents'
import { ContractsManager } from '../methods/snake'
import { ContractsStackingPool } from '../methods/stakckingPool'
import { artifactsResolver } from '../services/saveAnalyticArtifacts'
import { stackingPoolResolver } from '../services/saveStatisticInfoData'
import { Op } from 'sequelize'
import Web3 from 'web3'
import { networks } from '../constants/networks'
import { contracts } from '../constants/contracts'
import db from "../database/models"

const paymentPeriodDays = 7;
const rewardPercent = 0.1;
const chainId = process.env.IS_PROD ? 56 : 97;

const network = chainId === 56 ? networks.bsc_main : networks.bsc_test
const web3 = new Web3(network)
const { NFT_MANAGER, SNAKE_NFT } = contracts
const nftManager = new web3.eth.Contract(NFT_MANAGER.abi[chainId], NFT_MANAGER.address[chainId])
const snakeNft = new web3.eth.Contract(SNAKE_NFT.abi[chainId], SNAKE_NFT.address[chainId])
const privateKey = process.env.OWNER_PRIVATE_KEY
const owner = web3.eth.accounts.privateKeyToAccount('0x' + privateKey)

let profit = [
]

const getContractData = (methodId: Number) => {
  const contractsData = {
    1: {
      contracts: ContractsManager,
      resolveFunc: artifactsResolver
    },
    2: {
      contracts: ContractsStackingPool,
      resolveFunc: stackingPoolResolver
    }
  }
  return contractsData[methodId]
}

const setTrophyReward = async (currentTimestamp) => {
  for (let i = paymentPeriodDays; i > 0; i--) {
    console.log(i)
    let totalProfitForPeriod = await getTotalProfitForDay(currentTimestamp, i)
    console.log("profit ", totalProfitForPeriod)
    let snakesWinnedTrophies = await getSnakesWinnedTrophies(currentTimestamp, i);
    console.log("winned snakes ", i, " ", snakesWinnedTrophies)
    let amountPerSnake = (totalProfitForPeriod * rewardPercent / snakesWinnedTrophies.length);
    let objects = snakesWinnedTrophies.map((e) => { return { snake: e.snakeId, profitAmount: amountPerSnake } });
    console.log(objects);

    objects.forEach(e => {
      let ex = profit.find(pe => pe.snake === e.snake)
      if(ex) {
        ex.profitAmount += e.profitAmount;
      } else {
        profit.push(e)
      }
    });
    console.log("profit", profit)
  }
}

const getTotalProfitForDay = async (currentTime, n) => {
  let periodStartTimestamp = ((parseInt(currentTime / 86400000) * 86400000) - n * 86400000) - 2 * 86400000
  let updatedPeriodTimestamp = periodStartTimestamp + 2 * 86400000

  console.log("profit from ", new Date(periodStartTimestamp), " to ", new Date(updatedPeriodTimestamp))

  let data = await db.Agregated.findAll({
    attributes: ['totalScore', 'preyPrice'],
    where: {
      time : {
        [Op.between]: [new Date(periodStartTimestamp), new Date(updatedPeriodTimestamp)]
      },
      chainId
    }
  })

  if(data.length > 2) {
    return data[0].totalScore * data[1].preyPrice
  }
  else {
    return 0;
  }
}

const getSnakesWinnedTrophies = async (currentTime, n) => {
  let periodStartTimestamp = (parseInt(currentTime / 86400000) * 86400000) - 7 * 86400000
  let updatedPeriodTimestamp = periodStartTimestamp + (8 - n) * 86400000

  console.log("trophies from ", new Date(periodStartTimestamp), " to ", new Date(updatedPeriodTimestamp))

  return await db.TrophyArtifact.findAll({
    attributes: ['snakeId'],
    where: {
      isWinning: true,
      chainId,
      timestamp : {
        [Op.between]: [periodStartTimestamp, updatedPeriodTimestamp]
      }
    }
  })
}

const sentRewardForSnake = async (snakeId, paymentAmount) => {

  let snakeOwner = await snakeNft.methods.ownerOf(snakeId).call()

  let object = {
    snakeId,
    user: snakeOwner,
    paymentAmount,
    timestamp: new Date(),
    chainId,
    transactionHash: "",
    error: ""
  }

  let paymentAmountConverted = "0x" + (paymentAmount * 10 ** 18).toString(16);
  
  try {
    await nftManager.methods.updateGameBalance(snakeId, paymentAmountConverted, 5).send({
      from: owner.address,
      gas: 500000,
      gasPrice: 15000000000
    }).on('receipt', async (res) => {
      console.log(res)
      object.txHash = res.transactionHash;
      await db.TrophyArtifactPayment.create(object);
    })
  } catch (err) {
    console.log(err);
    object.txHash = res.e;
    await db.TrophyArtifactPayment.create(object);
  }
}

export const sendTrophyReward = async () => {
  let zeroTime = (parseInt(Date.now() / 86400000) * 86400000)
  await setTrophyReward(zeroTime)

  let promises = profit.map((s) => {
    return sentRewardForSnake(s.snake, s.profitAmount)
  })
  // await Promise.all(promises)
}

export const writeContracts = async (methodId: Number) => {
  return new Promise((resolve, reject) => {
    const createPromise = (argsValue) => {
      return new Promise((resolve, reject) => {
        resolve(checkContractEvents(...argsValue))
      })
    }
    const { contracts, resolveFunc } = getContractData(methodId)
    const objLength = contracts.length
    let iteration = 0

    const contractsPromise = (ind) => {
      createPromise(Object.values(contracts[ind]))
        .then((res) => {
          ++iteration
          startProm(contractsPromise)
        })
        .catch((err) => console.log(err))
    }

    const startProm = (callback) => {
      if (iteration <= objLength - 1) {
        callback(iteration)
      } else {
        resolve(resolveFunc())
      }
    }
    startProm(contractsPromise)
  })
}