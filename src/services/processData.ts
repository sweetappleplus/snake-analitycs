//@ts-nocheck
import { checkContractEvents } from './checkContractEvents'
import { ContractsManager } from '../methods/snake'
import { ContractsStackingPool } from '../methods/stakckingPool'
import { artifactsResolver } from '../services/saveAnalyticArtifacts'
import { stackingPoolResolver } from '../services/saveStatisticInfoData'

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
