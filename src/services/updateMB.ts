// @ts-nocheck
import { contracts } from '../constants/contracts'
import { networks } from '../constants/networks'
import { Sequelize, Op } from 'sequelize'
import Web3 from 'web3'
import db from '../database/models'
const { NFT_MANAGER } = contracts
let count = 0

const checkEvents = async (network, chainId, methodId, contract, event, fromBlock, toBlock) => {
  try {
    const tmp = await contract.getPastEvents(event, { fromBlock, toBlock }, (err, events) => events)
    count = 0
    if (tmp.length === 0) return tmp
    let tmpWithDate = await Promise.all(
      tmp.map(async (e) => {
        let block = await network.eth.getBlock(e.blockNumber)
        let date = {
          chainId: chainId,
          methodId: methodId,
          timestamp: block.timestamp * 1000
        }

        let objWithDate = Object.assign(e, date)
        return objWithDate
      })
    )

    return tmpWithDate
  } catch (err) {
    console.error(`Error in getEvents`)
    // console.error(err)
    count++
    console.log(count)
    if (count > 30) {
      count = 0
      throw new Error('Too many failed getEvents')
    } else {
      return await checkEvents(network, chainId, methodId, contract, event, fromBlock, toBlock)
    }
  }
}

export const updateMB = async () => {
    const BSC_NETWORK = new Web3(networks.bsc_main)
    const abi = NFT_MANAGER.abi[56]
    const contract = NFT_MANAGER.address[56]
    const NFT_MANAGER_CONTRACT = new BSC_NETWORK.eth.Contract(abi, contract)
    const startBlock = 13106957 //13081958 // startblock for nft manager
    const latestBlock = await BSC_NETWORK.eth.getBlockNumber()
    console.log('Start block =====', startBlock);
    for (let i = startBlock; i < latestBlock; i += 5000) {
        const to = i + 5000
        console.log(`Blocks from ${i} to ${to}`);
        const events = await checkEvents(BSC_NETWORK, 56, 4, NFT_MANAGER_CONTRACT, 'UpdateGameBalance', i, to)

        const formatted = events.map(e => {
            return {
                id: `${e.transactionHash}`,
                blockNumber: e.blockNumber,
                address: e.address,
                transactionHash: e.transactionHash,
                snakeId: e.returnValues.snakeId,
                artifactId: e.returnValues.artifactId,
                updater: e.returnValues.updater,
                newGameBalance: e.returnValues.newGameBalance,
                oldGameBalance: e.returnValues.oldGameBalance,
                chainId: e.chainId,
                event: e.event,
                timestamp: e.timestamp
            }
        })
        await db.UpdateBalanceEvent.bulkCreate(formatted, { ignoreDuplicates: true })
        console.log(events);
    }
}

export const getDataFromUGB = async () => {
    const mysteryBoxEvents = await db.MysteryBoxArtifact.findAll({
        where: {
            transactionHash: null
        },
        order: Sequelize.col('blockNumber')
    })
    const updatesGB = await db.UpdateBalanceEvent.findAll({
        where: {
            artifactId: '1'
        },
        order: Sequelize.col('blockNumber')
    })
    const artifactEvent = await db.ArtifactEvent.findAll({
        where: {
            event: 'ApplyMysteryBoxArtifact'
        },
        order: Sequelize.col('blockNumber')
    })
    console.log(mysteryBoxEvents.length, mysteryBoxEvents.slice(0, 5), updatesGB.slice(0, 5), artifactEvent.length);
    // return
    let buffer = []
    let testArr = []
    for (let e of mysteryBoxEvents) {
        const prizeAmount = +e.prizeAmount
        const { applyingTime, snakeId, blockNumber } = e

        // const ae = artifactEvent.find(event => event.applyingTime === applyingTime && +event.snakeId === +snakeId && event.blockNumber === blockNumber)

        const isInBuffer = buffer.find(ev => {
            return snakeId === +ev.snakeId && +ev.prizeAmount === prizeAmount
        })
        if (isInBuffer) {
            console.log(buffer.length);
            // let [first] = buffers
            testArr.push({...isInBuffer})
            await db.MysteryBoxArtifact.update({
                transactionHash: isInBuffer.transactionHash,
                timestamp: +isInBuffer.timestamp,
            }, {
                where: {
                    id: e.id
                }
            })
            buffer = buffer.filter(ev => ev.transactionHash !== isInBuffer.transactionHash)
        } else {
            let test = updatesGB.filter(ev => {
                const prize = parseInt((+ev.newGameBalance - +ev.oldGameBalance) / 10 ** 18)
                // console.log(prize)
                return +ev.snakeId === +snakeId && prizeAmount === prize
            }).sort((a, b) => a.blockNumber - b.blockNumber)

            test = test.map(ev => {
                return {
                    transactionHash: ev.transactionHash,
                    blockNumber: ev.blockNumber,
                    timestamp: ev.timestamp,
                    snakeId,
                    prizeAmount,

                }
            })
            const [first, ...other] = test
            if (first) {
                testArr.push(first)
                await db.MysteryBoxArtifact.update({
                    transactionHash: first.transactionHash,
                    timestamp: +first.timestamp,
                }, {
                    where: {
                        id: e.id
                    }
                })
                // test.shift()
                buffer = [...buffer, ...other]
            }
            
        }

        // console.log(test, snakeId);
    }
    console.log(testArr.length, mysteryBoxEvents.length);
    // const l = testArr.map(el => el.transactionHash)

    // const s = [...new Set(l)]
    // console.log(s.slice(0, 25), s.length);
}