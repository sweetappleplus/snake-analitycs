//@ts-nocheck
import db from "../database/models"
import {

} from "../utils/formatedData"

const getStartBlock = async (startContract: string, contractTitle: string) => {
  let startBlock = await db.StartBlock.findOne({
    where: { contract: contractTitle },
  })

  if (startBlock === null) {
    startBlock = await db.StartBlock.create({
      contract: contractTitle,
      blockNumber: startContract
    })
  }

  return startBlock.blockNumber
}
let startFromBlock
let count = 0

const getSwapEventModel = (eventName) => {
  const events = {
    'swap': 'SwapEvent',
  }
  return events[eventName]
}

async function swapEventsProcesses(rawData: any) {
  let events = formatedSwapData(rawData)

  // await handleSwapEvents(events)
  for (let key in events) {
    if (events[key].length) {
      const model = getSwapEventModel(key)

      await db[model].bulkCreate(events[key], { ignoreDuplicates: true })
    }
  }
  return false
}

function formattedData(methodId: number) {
    const formattedDataByMethod = {
    }
    return formattedDataByMethod[methodId]
}

function getModelName(methodId: number): string {
    const modelsNames = {
        1: "SwapEvent", // custom handler
    }
    return modelsNames[methodId]
}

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
          timestamp: block.timestamp * 1000,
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
    if (count > 15) {
      count = 0
      throw new Error("Too many failed getEvents")
    } else {
      return await checkEvents(network, chainId, methodId, contract, event, fromBlock, toBlock)
    }
  }
}



export const checkContractEvents = async (
  network,
  chainId,
  methodId,
  contract,
  contractTitle,
  event,
  startContract
) => {
    const latestBlock = await network.eth.getBlockNumber()
    console.log("latestBlock", latestBlock, "for contract", contractTitle)
    let result = []
    startFromBlock = await getStartBlock(startContract, contractTitle)
    console.log(startFromBlock, "-------- startBlock for contract", contractTitle)

    for (let idx = startFromBlock; idx < latestBlock; idx += 5000) {
        const temp = await checkEvents(network, chainId, methodId, contract, event, idx, idx + 5000)
        if (temp.length !== 0) {
            let formattedFunc = formattedData(methodId)

            let eventData = await formattedFunc(temp)

            if (eventData) {
              await db[getModelName(methodId)].bulkCreate(eventData, {ignoreDuplicates: true})
            }
        }
        await db.StartBlock.update({blockNumber: idx + 1}, {where: {contract: contractTitle}})
        console.log(idx, contractTitle)
    }

    await db.StartBlock.update({blockNumber: latestBlock + 1}, {where: {contract: contractTitle}})
    return result
}

// 8141568