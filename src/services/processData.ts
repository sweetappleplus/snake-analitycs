//@ts-nocheck
import { checkContractEvents } from './checkContractEvents'
import { ContractsManager, GameArtifacts } from '../methods/snake'
import { ContractsStackingPool } from '../methods/stakckingPool'
import { artifactsResolver } from '../services/saveAnalyticArtifacts'
import { stackingPoolResolver } from '../services/saveStatisticInfoData'
import { Op } from 'sequelize'
import Web3 from 'web3'
import axios from 'axios'
import { networks } from '../constants/networks'
import { contracts } from '../constants/contracts'
import db from '../database/models'

const { NFT_MANAGER, SNAKE_NFT, STACKING_POOL, BUSD } = contracts

const chainId = process.env.IS_PROD ? 56 : 97
const network = chainId === 56 ? networks.bsc_main : networks.bsc_test
const web3 = new Web3(network)

const nftManager = new web3.eth.Contract(NFT_MANAGER.abi[chainId], NFT_MANAGER.address[chainId])
const snakeNft = new web3.eth.Contract(SNAKE_NFT.abi[chainId], SNAKE_NFT.address[chainId])
const stakingPool = new web3.eth.Contract(STACKING_POOL.abi[chainId], STACKING_POOL.address[chainId])
const busd = new web3.eth.Contract(BUSD.abi[chainId], BUSD.address[chainId])

const privateKey = process.env.OWNER_PRIVATE_KEY
const owner = web3.eth.accounts.privateKeyToAccount('0x' + privateKey)
web3.eth.accounts.wallet.add(owner)

const dayInMs = 86400000
const gas = 500000
const gasPrice = 15000000000
const precision = 10 ** 18

const paymentPeriodDays = 7
const trophyRewardPercent = 0.1
const unicornRewardPercent = 0.02
let nonExistingSnakes = []
let trophyProfit = []
let totalProfit = 0

const getSNKRate = async (amount) => {
  try {
    let result = await axios.get('https://pro-api.coinmarketcap.com/v1/tools/price-conversion', {
      params: {
        id: 14239,
        amount: amount
      },
      headers: {
        'X-CMC_PRO_API_KEY': process.env.COINMARKETCAP_API_KEY
      }
    })

    return result.data.data.quote.USD.price
  } catch (e) {
    console.log(e.response.data.error_message)
    return 0
  }
}

const consoleResolver = () => {
  console.log('Artifacts updated')
}

const getContractData = (methodId: Number) => {
  const contractsData = {
    1: {
      contracts: ContractsManager,
      resolveFunc: artifactsResolver
    },
    2: {
      contracts: ContractsStackingPool,
      resolveFunc: stackingPoolResolver
    },
    3: {
      contracts: GameArtifacts,
      resolveFunc: consoleResolver
    }
  }
  return contractsData[methodId]
}

const setTrophyReward = async (currentTimestamp) => {
  for (let i = paymentPeriodDays; i > 0; i--) {
    let totalProfitForPeriod = await getTotalProfitForDay(currentTimestamp, i)
    console.log(`day ${i} total profit for day: `)
    console.log(totalProfitForPeriod)
    let snakesWinnedTrophies = await getSnakesWinnedTrophies(currentTimestamp, i)
    console.log(`day ${i} winned snakes: `)
    console.log(snakesWinnedTrophies)
    let amountPerSnake = 0

    if (snakesWinnedTrophies.length == 0) {
      totalProfit += parseFloat(totalProfitForPeriod)
      console.log('total profit for day: ', totalProfitForPeriod)
      console.log('total profit: ', totalProfit)
      amountPerSnake = (totalProfitForPeriod * trophyRewardPercent) / snakesWinnedTrophies.length
    } else {
      totalProfit += parseFloat(totalProfitForPeriod)
      console.log('total profit: ', totalProfit)
      amountPerSnake = (totalProfit * trophyRewardPercent) / snakesWinnedTrophies.length
    }

    let objects = snakesWinnedTrophies.map((e) => {
      return { snake: e.snakeId, profitAmount: amountPerSnake }
    })
    console.log(objects)

    objects.forEach((e) => {
      let ex = trophyProfit.find((pe) => pe.snake === e.snake)
      if (ex) {
        ex.profitAmount += e.profitAmount
      } else {
        trophyProfit.push(e)
      }
    })
    console.log(`day ${i} distributed profit: `)
    console.log(trophyProfit)
  }
}

const getTotalProfitForDay = async (currentTime, n) => {
  let periodStartTimestamp = parseInt(currentTime / 86400000) * 86400000 - n * 86400000 - 2 * 86400000
  let updatedPeriodTimestamp = periodStartTimestamp + 2 * 86400000

  console.log('profit from ', new Date(periodStartTimestamp), ' to ', new Date(updatedPeriodTimestamp))

  let data = await db.Agregated.findAll({
    attributes: ['totalScore', 'preyPrice'],
    where: {
      time: {
        [Op.between]: [new Date(periodStartTimestamp), new Date(updatedPeriodTimestamp)]
      },
      chainId
    },
    order: [['id', 'ASC']]
  })

  if (data.length > 2) {
    console.log('totalScore ', data[1].totalScore)
    console.log('totalScore ', data[0].preyPrice)

    return data[1].totalScore * data[0].preyPrice
  } else {
    return 0
  }
}

const getSnakesWinnedTrophies = async (currentTime, n) => {
  let periodStartTimestamp = parseInt(currentTime / 86400000) * 86400000 - 7 * 86400000
  let updatedPeriodTimestamp = periodStartTimestamp + (8 - n) * 86400000

  console.log('trophies from ', new Date(periodStartTimestamp), ' to ', new Date(updatedPeriodTimestamp))

  return await db.TrophyArtifact.findAll({
    attributes: ['snakeId'],
    where: {
      isWinning: true,
      chainId,
      timestamp: {
        [Op.between]: [periodStartTimestamp, updatedPeriodTimestamp]
      }
    }
  })
}

const sentRewardForSnake = async (snakeId, paymentAmount) => {
  let object = {
    snakeId,
    user: '',
    paymentAmount,
    timestamp: Date.now(),
    chainId,
    transactionHash: '',
    error: ''
  }

  try {
    object.user = await snakeNft.methods.ownerOf(snakeId).call()

    let paymentAmountConverted = '0x' + (paymentAmount * precision).toString(16)

    let result = await nftManager.methods.updateGameBalance(snakeId, paymentAmountConverted, 5).send({
      from: owner.address,
      gas,
      gasPrice
    })

    if (result) {
      object.transactionHash = result.transactionHash
      await db.TrophyArtifactPayment.create(object)
    }
  } catch (err) {
    object.transactionHash = err?.transactionHash
    object.error = err?.message
    await db.TrophyArtifactPayment.create(object)
  }
}

const getUnicornOwners = async (latestBlock) => {
  let eventsData = await nftManager.getPastEvents(
    'ApplyRainbowUnicornArtifact',
    {
      fromBlock: latestBlock - 4999,
      toBlock: latestBlock
    },
    (err, events) => {
      if (err) console.log(err)
    }
  )

  if (eventsData.length == 0) {
    return await getUnicornOwners(latestBlock - 4999)
  } else {
    return eventsData.map((i) => {
      return i.returnValues.user
    })
  }
}

const getTotalEarnedAmount = async () => {
  let totalEarned = 0

  let latestBlock = await web3.eth.getBlockNumber()
  let lastSnakeId = await getLastSnakeId(latestBlock)

  for (let i = lastSnakeId; i > 0; i--) {
    if (!nonExistingSnakes.includes(i)) {
      try {
        let result = await stakingPool.methods.earned(i).call()
        totalEarned += parseInt(result)
      } catch (e) {
        nonExistingSnakes.push(i)
        continue
      }
    }
  }

  return totalEarned
}

const getLastSnakeId = async (latestBlock) => {
  let eventsData = await nftManager.getPastEvents(
    'HatchEgg',
    {
      fromBlock: latestBlock - 4999,
      toBlock: latestBlock
    },
    (err, events) => {
      if (err) console.log(err)
    }
  )

  if (eventsData.length == 0) {
    return await getLastSnakeId(latestBlock - 4999)
  } else {
    return eventsData[eventsData.length - 1].returnValues.tokenId
  }
}

const sendRewardToUnicornOwner = async (user, paymentAmount, totalEarned) => {
  let object = {
    user,
    totalEarned: totalEarned / precision,
    paymentAmount: paymentAmount / precision,
    timestamp: Date.now(),
    chainId,
    transactionHash: '',
    error: ''
  }

  let paymentAmountConverted = '0x' + paymentAmount.toString(16)

  try {
    let result = await busd.methods.transfer(user, paymentAmountConverted).send({
      from: owner.address,
      gas,
      gasPrice
    })

    if (result) {
      object.transactionHash = result.transactionHash
      await db.UnicornArtifactPayment.create(object)
    }
  } catch (err) {
    object.transactionHash = err?.transactionHash
    object.error = err?.message
    await db.UnicornArtifactPayment.create(object)
  }
}

const getEarnedDifference = async (user, totalEarned) => {
  let previousPayments = await db.UnicornArtifactPayment.findAll({
    where: {
      user: user
    },
    order: [['id', 'DESC']]
  })

  if (previousPayments[0]) {
    if (previousPayments[0].totalEarned < totalEarned) {
      return 0
    } else {
      return totalEarned - previousPayments[0].totalEarned
    }
  } else {
    return totalEarned
  }
}

const getSnakeGameBalance = async (snakeId) => {
  return await nftManager.methods.getSnakeStats(snakeId).call()
}

export const sendTrophyReward = async () => {
  let zeroTime = parseInt(Date.now() / dayInMs) * dayInMs
  await setTrophyReward(zeroTime)

  console.log(trophyProfit)

  for (let p of trophyProfit) {
    let result = await getSnakeGameBalance(p.snake)
    console.log(result.GameBalance / precision)
    await sentRewardForSnake(p.snake, p.profitAmount)

    result = await getSnakeGameBalance(p.snake)
    console.log(result.GameBalance / precision)
  }

  trophyProfit = []
}

export const sendUnicornReward = async () => {
  let latestBlock = await web3.eth.getBlockNumber()
  let owners = await getUnicornOwners(latestBlock)
  console.log(owners)
  let totalEarned = await getTotalEarnedAmount(latestBlock)
  console.log(totalEarned)

  for (let u of owners) {
    let earnedDifference = await getEarnedDifference(u, totalEarned)

    if (earnedDifference == 0) {
      return
    }

    let reward = (earnedDifference * unicornRewardPercent) / precision
    let rewardConverted = await getSNKRate(reward)

    console.log(`Reward: ${reward} SNK \nReward: ${rewardConverted} BUSD`)
    console.log(owners)

    await sendRewardToUnicornOwner(u, rewardConverted * precision, totalEarned)
  }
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
