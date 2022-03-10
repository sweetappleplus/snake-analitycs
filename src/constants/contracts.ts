// @ts-ignore
import { abiP2P, abiSnakeNFT, abiNFTManager, abiSnakeEggNFT, abiStackingPool, abiSnakeEggsShop, abiBEP20 } from './abis'
// import abiSnakeNFT from './abis/snakesNFTABI.json'
export const contracts = {
  SNAKE_NFT: {
    title: 'SNAKE_NFT',
    address: {
      56: '0x60eeA3b56dCb94b2FF00167e53C4714DbBeC7952',
      97: '0x60eeA3b56dCb94b2FF00167e53C4714DbBeC7952'
    },
    abi: {
      97: abiSnakeNFT,
      56: abiSnakeNFT
    }
  },
  SNAKE_EGG_NFT: {
    title: 'SNAKE_EGG_NFT',
    address: {
      97: '0xac531FC69C64f7fd8E5BeA674FF8c2fd38c3734f'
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
  },
  BUSD: {
    title: 'BUSD',
    address: {
      56: '0xe9e7CEA3DedcA5984780Bafc599bD69ADd087D56',
      97: '0xa8DB53d0c2960f7Fcc9D7464092aBf741aE8B71d'
    },
    abi: {
      56: abiBEP20,
      97: abiBEP20
    }
  }
}
