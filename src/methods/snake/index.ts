//@ts-nocheck
import Web3 from 'web3'
import { networks } from '../../constants/networks'
import { contracts } from '../../constants/contracts'

const BSC_MAIN = new Web3(networks.bsc_main)
const BSC_TEST = new Web3(networks.bsc_test)
const { SNAKE_NFT, NFT_MANAGER, SNAKE_EGG_NFT, STACKING_POOL, SNAKE_EGGS_SHOP, P2P } = contracts

// export const SNAKE_NFT_CONTRACT = new BSC_TEST.eth.Contract(SNAKE_NFT.abi, SNAKE_NFT.address)
// export const SNAKE_EGG_NFT_CONTRACT = new BSC_TEST.eth.Contract(SNAKE_EGG_NFT.abi, SNAKE_EGG_NFT.address)
// export const STACKING_POOL_CONTRACT = new BSC_TEST.eth.Contract(STACKING_POOL.abi, STACKING_POOL.address)
export const NFT_MANAGER_CONTRACT = new BSC_TEST.eth.Contract(NFT_MANAGER.abi[97], NFT_MANAGER.address[97])
// export const P2P_CONTRACT = new BSC_TEST.eth.Contract(P2P.abi, P2P.address)
// export const SNAKE_EGGS_SHOP_CONTRACT = new BSC_TEST.eth.Contract(SNAKE_EGGS_SHOP.abi, SNAKE_EGGS_SHOP.address)
export const Contracts = [
  // {
  //   BSC_TEST,
  //   chainId: 56,
  //   method: 1,
  //   SNAKE_NFT_CONTRACT,
  //   contractTitle: `${SNAKE_NFT.title}_TEST`,
  //   event: 'allEvents',
  //   startBlock: 14466334
  // },
  {
    BSC_TEST,
    chainId: 97,
    method: 1,
    NFT_MANAGER_CONTRACT,
    contractTitle: `${NFT_MANAGER.title}_TEST`,
    event: 'allEvents',
    startBlock: 14561561
  },
  // {
  //   BSC_TEST,
  //   chainId: 56,
  //   method: 1,
  //   SNAKE_EGG_NFT_CONTRACT,
  //   contractTitle: `${SNAKE_EGG_NFT.title}_TEST`,
  //   event: 'allEvents',
  //   startBlock: 14466324
  // },
  // {
  //   BSC_TEST,
  //   chainId: 56,
  //   method: 1,
  //   STACKING_POOL_CONTRACT,
  //   contractTitle: `${STACKING_POOL.title}_TEST`,
  //   event: 'allEvents',
  //   startBlock: 14466344
  // },
  // {
  //   BSC_TEST,
  //   chainId: 56,
  //   method: 1,
  //   SNAKE_EGGS_SHOP_CONTRACT,
  //   contractTitle: `${SNAKE_EGGS_SHOP.title}_TEST`,
  //   event: 'allEvents',
  //   startBlock: 14466457
  // },
  // {
  //   BSC_TEST,
  //   chainId: 56,
  //   method: 1,
  //   P2P_CONTRACT,
  //   contractTitle: `${P2P.title}_TEST`,
  //   event: 'allEvents',
  //   startBlock: 14466473
  // }
]

// event ApplyMysteryBoxArtifact(snakeId, applyingTime, user);

// event ApplyDiamondArtifact(snakeId, applyingTime, user);

// event ApplyBombArtifact(snakeId, applyingTime, user);

// event ApplyMouseArtifact(snakeId, stakeAmountBonus, applyingTime, user);

// event ApplyShadowSnakeArtifact(uint indexed snakeId, uint stakeAmountBonus, uint applyingTime, address indexed user);

// event ApplyTrophyArtifact(uint indexed snakeId, uint applyingTime, address indexed user);

// event ApplyRainbowUnicornArtifact(uint indexed snakeId, uint applyingTime, address indexed user);

// event ApplySnakeHunterArtifact(uint indexed snakeId, uint applyingTime, address indexed user);

// event ApplySnakeCharmerArtifact(uint indexed snakeId, uint applyingTime, address indexed user);

// event ApplySnakeTimeArtifact(uint indexed snakeId, uint applyingTime, address indexed user);