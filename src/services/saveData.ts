//@ts-nocheck
import { writeLendToAgregated } from "./dAppLendDB"
import { swapResolver } from "./SwapDB"
import {
  writeSoftStakingToAgregated,
  writeHardStakingToAgregated,
  writeLpStakingToAgregated,
} from "./StakingDB"
import { writeP2PsToAgregated } from "./dAppP2PDB"
import { writeBorrowToAgregated } from "./dAppBorrowDb"
import { writePoolToAgregated } from "./PoolDB"
import { SwapContracts } from "../methods/SWAP/contracts"
import { NimbusFactoryContracts } from "../methods/NimbusFactory/contracts"
import { LendContracts } from "../methods/dAppLend/contracts"
import { BorrowContracts } from "../methods/dAppBorrow/contracts"
import { P2PContracts } from "../methods/dAppP2P/contracts"
import { checkContractEvents } from "./checkContractEvents"
import { PoolContracts } from "../methods/Pool/contracts"
import {InitialContracts} from "../methods/InitialAcquisition/initialContracts";
import { SoftStakingContracts } from "../methods/SoftStaking/contracts"
import { HardStakingContracts } from "../methods/HardStaking/contracts"
import { LpStakingContracts } from "../methods/LpStaking/contracts"

const getContractData = (methodId: Number) => {
  const contractsData = {
    1: {
      contracts: SwapContracts,
      resolveFunc: swapResolver
    },
    2: {
      contracts: SoftStakingContracts,
      resolveFunc: writeSoftStakingToAgregated
    },
    3: {
      contracts: HardStakingContracts,
      resolveFunc: writeHardStakingToAgregated
    },
    4: {
      contracts: LendContracts,
      resolveFunc: writeLendToAgregated
    },
    5: {
      contracts: P2PContracts,
      resolveFunc: writeP2PsToAgregated
    },
    6: {
      contracts: LpStakingContracts,
      resolveFunc: writeLpStakingToAgregated
    },
    7: {
      contracts: BorrowContracts,
      resolveFunc: writeBorrowToAgregated
    },
    8: {
      contracts: PoolContracts,
      resolveFunc: writePoolToAgregated
    },
    9: {
      contracts: NimbusFactoryContracts,
      resolveFunc: () => {}
    },
    10: {
      contracts: InitialContracts,
      resolveFunc: () => {}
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

// export const writeInitialContracts = async () => {
//   return new Promise((resolve, reject) => {
//     const createPromise = (argsValue) => {
//       return new Promise((resolve, reject) => {
//         resolve(checkContractEvents(...argsValue))
//       })
//     }

//     const objLength = InitialContracts.length
//     let iteration = 0

//     const initialContractsPromise = (ind) => {
//       createPromise(Object.values(InitialContracts[ind]))
//           .then((res) => {
//             ++iteration
//             startProm(initialContractsPromise)
//           })
//           .catch((err) => console.log(err))
//     }

//     const startProm = (callback) => {
//       if (iteration <= objLength - 1) {
//         callback(iteration)
//       } else {
//         resolve()
//       }
//     }
//     startProm(initialContractsPromise)
//   })
// }

// export const writeLendContracts = async () => {
//   return new Promise((resolve, reject) => {
//     const createPromise = (argsValue) => {
//       return new Promise((resolve, reject) => {
//         resolve(checkContractEvents(...argsValue))
//       })
//     }

//     const objLength = LendContracts.length
//     let iteration = 0

//     const lendContractsPromise = (ind) => {
//       createPromise(Object.values(LendContracts[ind]))
//         .then((res) => {
//           ++iteration
//           startProm(lendContractsPromise)
//         })
//         .catch((err) => console.log(err))
//     }

//     const startProm = (callback) => {
//       if (iteration <= objLength - 1) {
//         callback(iteration)
//       } else {
//         resolve(writeLendToAgregated())
//       }
//     }

//     startProm(lendContractsPromise)
//   })
// }
// export const writePoolContracts = async () => {
//   return new Promise((resolve, reject) => {
//     const createPromise = (argsValue) => {
//       return new Promise((resolve, reject) => {
//         resolve(checkContractEvents(...argsValue))
//       })
//     }

//     const objLength = PoolContracts.length
//     let iteration = 0

//     const poolContractsPromise = (ind) => {
//       createPromise(Object.values(PoolContracts[ind]))
//         .then((res) => {
//           ++iteration
//           startProm(poolContractsPromise)
//         })
//         .catch((err) => console.log(err))
//     }

//     const startProm = (callback) => {
//       if (iteration <= objLength - 1) {
//         callback(iteration)
//       } else {
//         resolve(writePoolToAgregated())
//       }
//     }

//     startProm(poolContractsPromise)
//   })
// }

// export const writeBorrowContracts = async () => {
//   return new Promise((resolve, reject) => {
//     const createPromise = (argsValue) => {
//       return new Promise((resolve, reject) => {
//         resolve(checkContractEvents(...argsValue))
//       })
//     }

//     const objLength = BorrowContracts.length
//     let iteration = 0

//     const borrowContractsPromise = (ind) => {
//       createPromise(Object.values(BorrowContracts[ind]))
//         .then((res) => {
//           ++iteration
//           startProm(borrowContractsPromise)
//         })
//         .catch((err) => console.log(err))
//     }

//     const startProm = (callback) => {
//       if (iteration <= objLength - 1) {
//         callback(iteration)
//       } else {
//         resolve(writeBorrowToAgregated())
//       }
//     }

//     startProm(borrowContractsPromise)
//   })
// }

// export const writeP2PContracts = async () => {
//   return new Promise((resolve, reject) => {
//     const createPromise = (argsValue) => {
//       return new Promise((resolve, reject) => {
//         resolve(checkContractEvents(...argsValue))
//       })
//     }

//     const objLength = P2PContracts.length
//     let iteration = 0

//     const P2PContractsPromise = (ind) => {
//       createPromise(Object.values(P2PContracts[ind]))
//         .then((res) => {
//           ++iteration
//           startProm(P2PContractsPromise)
//         })
//         .catch((err) => console.log(err))
//     }

//     const startProm = (callback) => {
//       if (iteration <= objLength - 1) {
//         callback(iteration)
//       } else {
//         resolve(writeP2PsToAgregated())
//       }
//     }

//     startProm(P2PContractsPromise)
//   })
// }

// export const writeSwapContracts = async () => {
//   return new Promise((resolve, reject) => {
//     const createPromise = (argsValue) => {
//       return new Promise((resolve, reject) => {
//         resolve(checkContractEvents(...argsValue))
//       })
//     }

//     const objLength = SwapContracts.length
//     let iteration = 0

//     const swapContractsPromise = (ind) => {
//       createPromise(Object.values(SwapContracts[ind]))
//         .then((res) => {
//           ++iteration
//           startProm(swapContractsPromise)
//         })
//         .catch((err) => console.log(err))
//     }

//     const startProm = (callback) => {
//       if (iteration <= objLength - 1) {
//         callback(iteration)
//       } else {
//         resolve(writeSwapsToAgregated())
//       }
//     }

//     startProm(swapContractsPromise)
//   })
// }

// export const writeNimbusFactoryContracts = async () => {
//   return new Promise((resolve, reject) => {
//     const createPromise = (argsValue) => {
//       return new Promise((resolve, reject) => {
//         resolve(checkContractEvents(...argsValue))
//       })
//     }

//     const objLength = NimbusFactoryContracts.length
//     let iteration = 0

//     const func1 = (ind) => {
//       createPromise(Object.values(NimbusFactoryContracts[ind]))
//         .then((res) => {
//           ++iteration
//           startProm(func1)
//         })
//         .catch((err) => console.log(err))
//     }

//     const startProm = (callback) => {
//       if (iteration <= objLength - 1) {
//         callback(iteration)
//       } else {
//         resolve()
//       }
//     }

//     startProm(func1)
//   })
// }

// export const writeSoftStakingContracts = async () => {
//   return new Promise((resolve, reject) => {
//     const createPromise = (argsValue) => {
//       return new Promise((resolve, reject) => {
//         resolve(checkContractEvents(...argsValue))
//       })
//     }

//     const objLength = SoftStakingContracts.length
//     let iteration = 0

//     const softStakingContractsPromise = (ind) => {
//       createPromise(Object.values(SoftStakingContracts[ind]))
//         .then((res) => {
//           ++iteration
//           startProm(softStakingContractsPromise)
//         })
//         .catch((err) => console.log(err))
//     }

//     const startProm = (callback) => {
//       if (iteration <= objLength - 1) {
//         callback(iteration)
//       } else {
//         resolve(writeSoftStakingToAgregated())
//       }
//     }

//     startProm(softStakingContractsPromise)
//   })
// }

// export const writeHardStakingContracts = async () => {
//   return new Promise((resolve, reject) => {
//     const createPromise = (argsValue) => {
//       return new Promise((resolve, reject) => {
//         resolve(checkContractEvents(...argsValue))
//       })
//     }

//     const objLength = HardStakingContracts.length
//     let iteration = 0

//     const hardStakingContractsPromise = (ind) => {
//       createPromise(Object.values(HardStakingContracts[ind]))
//         .then((res) => {
//           ++iteration
//           startProm(hardStakingContractsPromise)
//         })
//         .catch((err) => console.log(err))
//     }

//     const startProm = (callback) => {
//       if (iteration <= objLength - 1) {
//         callback(iteration)
//       } else {
//         resolve(writeHardStakingToAgregated())
//       }
//     }

//     startProm(hardStakingContractsPromise)
//   })
// }

// export const writeLpStakingContracts = async () => {
//   return new Promise((resolve, reject) => {
//     const createPromise = (argsValue) => {
//       return new Promise((resolve, reject) => {
//         resolve(checkContractEvents(...argsValue))
//       })
//     }

//     const objLength = LpStakingContracts.length
//     let iteration = 0

//     const lpStakingContractsPromise = (ind) => {
//       createPromise(Object.values(LpStakingContracts[ind]))
//         .then((res) => {
//           ++iteration
//           startProm(lpStakingContractsPromise)
//         })
//         .catch((err) => console.log(err))
//     }

//     const startProm = (callback) => {
//       if (iteration <= objLength - 1) {
//         callback(iteration)
//       } else {
//         resolve(writeLpStakingToAgregated())
//       }
//     }

//     startProm(lpStakingContractsPromise)
//   })
// }
