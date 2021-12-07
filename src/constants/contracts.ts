// @ts-ignore
import { abiP2P, abiSnakeNFT, abiNFTManager, abiSnakeEggNFT, abiStackingPool, abiSnakeEggsShop } from './abis'
// import abiSnakeNFT from './abis/snakesNFTABI.json'
export const contracts = {
  SNAKE_NFT: {
    title: 'SNAKE_NFT',
    address: {
      97: '0xc07CDA9D15cE84457C8b5E9435C17143aef42aaA'
    },
    abi: {
      97: abiSnakeNFT
    }
  },
  SNAKE_EGG_NFT: {
    title: 'SNAKE_EGG_NFT',
    address: {
      97: '0x2fca1446a5d3E2cac11163B39b76E5A9823740C5'
    },
    abi: {
      97: abiSnakeEggNFT
    }
  },
  STACKING_POOL: {
    title: 'STACKING_POOL',
    address: {
      56: '0xbb2d680b83ee0c7E1d13cf418f7754E923775Fd6',
      97: '0xbb2d680b83ee0c7E1d13cf418f7754E923775Fd6'
    },
    abi: {
      56: abiStackingPool,
      97: abiStackingPool
    }
  },
  NFT_MANAGER: {
    title: 'NFT_MANAGER',
    address: {
      56: process.env.MANAGER_CONTRACT || '0xb57f85cab3942b673c1aca56733bd2b311bdb994',
      97: process.env.MANAGER_CONTRACT || '0xb57f85cab3942b673c1aca56733bd2b311bdb994'
    },
    abi: {
      56: abiNFTManager,
      97: abiNFTManager
    }
  },
  SNAKE_EGGS_SHOP: {
    title: 'SNAKE_EGGS_SHOP',
    address: {
      97: '0xB99967C91eebB9000486dEE23345361F8c1E4647'
    },
    abi: {
      97: abiSnakeEggsShop
    }
  },
  P2P: {
    title: 'P2P',
    address: {
      97: '0xe43655390cEd85B09151F8c8f63539c2Afcf922F'
    },
    abi: {
      97: abiP2P
    }
  }
}
