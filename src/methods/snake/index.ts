//@ts-nocheck
import Web3 from 'web3'
import { networks } from '../../constants/networks'
import { contracts } from '../../constants/contracts'

const { NFT_MANAGER } = contracts

const isProd = process.env.IS_PROD

const BSC_NETWORK = new Web3(isProd ? networks.bsc_main : networks.bsc_test)

const abi = isProd ? NFT_MANAGER.abi[56] : NFT_MANAGER.abi[97]
const contract = isProd ? NFT_MANAGER.address[56] : NFT_MANAGER.address[97]
const NFT_MANAGER_CONTRACT = new BSC_NETWORK.eth.Contract(abi, contract)

export const ContractsManager = [
  {
    BSC_NETWORK,
    chainId: isProd ? 56 : 97,
    method: 1,
    NFT_MANAGER_CONTRACT,
    contractTitle: `${NFT_MANAGER.title}_${isProd ? 'MAIN' : 'TEST'}`,
    event: 'allEvents',
    startBlock: isProd ? 13081958 : 14574706
  }
]

export const GameArtifacts = [
  {
    BSC_NETWORK,
    chainId: isProd ? 56 : 97,
    method: 3,
    NFT_MANAGER_CONTRACT,
    contractTitle: `Game_Artifacts_${isProd ? 'MAIN' : 'TEST'}`,
    event: 'ApplyGameArtifact',
    startBlock: isProd ? 15913900 : 17413930
  },
  {
    BSC_NETWORK,
    chainId: isProd ? 56 : 97,
    method: 3,
    NFT_MANAGER_CONTRACT,
    contractTitle: `Digger_Artifact_${isProd ? 'MAIN' : 'TEST'}`,
    event: 'ApplyDiggerArtifact',
    startBlock: isProd ? 15913900 : 17413930
  }
]
