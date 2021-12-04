//@ts-nocheck
import Web3 from 'web3'
import { networks } from '../../constants/networks'
import { contracts } from '../../constants/contracts'

const { SNAKE_NFT, NFT_MANAGER, SNAKE_EGG_NFT, STACKING_POOL, SNAKE_EGGS_SHOP, P2P } = contracts

const isProd = process.env.IS_PROD
const abi = isProd ? NFT_MANAGER.abi[56] : NFT_MANAGER.abi[97]
const contract = isProd ? NFT_MANAGER.address[56] : NFT_MANAGER.address[97]

const BSC_NETWORK = new Web3(isProd ? networks.bsc_main : networks.bsc_test)
const NFT_MANAGER_CONTRACT = new BSC_NETWORK.eth.Contract(abi, contract)

export const Contracts = [
  {
    BSC_NETWORK,
    chainId: isProd ? 56 : 97,
    method: 1,
    NFT_MANAGER_CONTRACT,
    contractTitle: `${NFT_MANAGER.title}_${isProd ? 'MAIN': 'TEST'}`,
    event: 'allEvents',
    startBlock: isProd ? 13081958 : 14574706
  },
]
