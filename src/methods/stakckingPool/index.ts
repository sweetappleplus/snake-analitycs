//@ts-nocheck
import Web3 from 'web3'
import { networks } from '../../constants/networks'
import { contracts } from '../../constants/contracts'

const { STACKING_POOL } = contracts

const isProd = process.env.IS_PROD

const BSC_NETWORK = new Web3(isProd ? networks.bsc_main : networks.bsc_test)

const abi = isProd ? STACKING_POOL.abi[56] : STACKING_POOL.abi[97]
const contract = isProd ? STACKING_POOL.address[56] : STACKING_POOL.address[97]
const STACKING_POOL_CONTRACT = new BSC_NETWORK.eth.Contract(abi, contract)

export const ContractsStackingPool = [
  {
    BSC_NETWORK,
    chainId: isProd ? 56 : 97,
    method: 2,
    STACKING_POOL_CONTRACT,
    contractTitle: `${STACKING_POOL.title}_${isProd ? 'MAIN' : 'TEST'}`,
    event: 'Withdrawn',
    startBlock: isProd ? 13081657 : 14574589
  }
]
