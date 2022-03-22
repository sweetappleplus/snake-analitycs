// @ts-nocheck
import isArtifactEvents from '../constants/artifacts'

export const formattedArtifactData = (res) => {
  if (!res.length) return false
  // console.log(checkArtifactsEvent)
  let formattedObject = res.map((e) => {
    return {
      id: `${e.transactionHash}-${e.blockNumber}`,
      blockNumber: e.blockNumber,
      user: e.returnValues.user,
      address: e.address,
      transactionHash: e.transactionHash,
      snakeId: e.returnValues.snakeId,
      applyingTime: parseInt(e.returnValues.applyingTime),
      isHandled: false,
      chainId: e.chainId,
      event: e.event,
      timestamp: e.timestamp
    }
  })
  return formattedObject
}

export const formatedWithdrawnData = (res) => {
  let formattedObject = res.map((e) => {
    return {
      id: `${e.transactionHash}-${e.blockNumber}`,
      blockNumber: e.blockNumber,
      tokenId: e.returnValues.tokenId,
      address: e.address,
      transactionHash: e.transactionHash,
      amount: parseInt(e.returnValues.amount.slice(0, -18)),
      amountFull: e.returnValues.amount,
      to: e.returnValues.to,
      chainId: e.chainId,
      event: e.event,
      timestamp: e.timestamp
    }
  })
  return formattedObject
}

export const formatedSwapData = (res) => {
  let formattedObject = {
    swap: [],
    sync: [],
    mint: [],
    burn: [],
    transfer: [],
    approval: []
  }

  res.forEach((e) => {
    const swapEvent = e.event

    switch (swapEvent) {
      case 'Swap':
        formattedObject.swap.push({
          address: e.address,
          logIndex: e.logIndex,
          blockNumber: e.blockNumber,
          transactionHash: e.transactionHash,
          user: e.returnValues.sender,
          amount0In: e.returnValues.amount0In,
          amount1In: e.returnValues.amount1In,
          amount0Out: e.returnValues.amount0Out,
          amount1Out: e.returnValues.amount1Out,
          recipient: e.returnValues.to,
          chainId: e.chainId,
          methodId: e.methodId,
          timestamp: e.timestamp,
          eventName: 'swap'
        })
        break
      case 'Sync':
        formattedObject.sync.push({
          blockNumber: e.blockNumber,
          transactionHash: e.transactionHash,
          reserve0: e.returnValues.reserve0,
          reserve1: e.returnValues.reserve1,
          address: e.address,
          chainId: e.chainId,
          methodId: e.methodId,
          timestamp: e.timestamp,
          eventName: 'sync'
        })
        break
      case 'Approval':
        formattedObject.approval.push({
          blockNumber: e.blockNumber,
          transactionHash: e.transactionHash,
          owner: e.returnValues.owner,
          spender: e.returnValues.spender,
          value: e.returnValues.value,
          chainId: e.chainId,
          address: e.address,
          methodId: e.methodId,
          timestamp: e.timestamp,
          eventName: 'approval'
        })
        break
      case 'Transfer':
        formattedObject.transfer.push({
          address: e.address,
          blockNumber: e.blockNumber,
          transactionHash: e.transactionHash,
          user: e.returnValues.from,
          recipient: e.returnValues.to,
          value: e.returnValues.value,
          chainId: e.chainId,
          methodId: e.methodId,
          timestamp: e.timestamp,
          eventName: 'transfer'
        })
        break
      case 'Mint':
        formattedObject.mint.push({
          address: e.address,
          blockNumber: e.blockNumber,
          transactionHash: e.transactionHash,
          logIndex: e.logIndex,
          user: e.returnValues.sender,
          amount0: e.returnValues.amount0,
          amount1: e.returnValues.amount1,
          chainId: e.chainId,
          methodId: e.methodId,
          timestamp: e.timestamp,
          eventName: 'mint'
        })
        break
      case 'Burn':
        formattedObject.burn.push({
          address: e.address,
          blockNumber: e.blockNumber,
          transactionHash: e.transactionHash,
          user: e.returnValues.sender,
          logIndex: e.logIndex,
          amount0: e.returnValues.amount0,
          amount1: e.returnValues.amount1,
          chainId: e.chainId,
          methodId: e.methodId,
          timestamp: e.timestamp,
          eventName: 'burn'
        })
        break
      default:
        break
    }
  })
  //   let formattedObject = res.map((e) => {
  //     const swapEvent = e.event

  //     switch (swapEvent) {
  //       case 'Swap':
  //         return {
  //           blockNumber: e.blockNumber,
  //           transactionHash: e.transactionHash,
  //           user: e.returnValues.sender,
  //           amount0In: e.returnValues.amount0In,
  //           amount1In: e.returnValues.amount1In,
  //           amount0Out: e.returnValues.amount0Out,
  //           amount1Out: e.returnValues.amount1Out,
  //           recipient: e.returnValues.to,
  //           chainId: e.chainId,
  //           methodId: e.methodId,
  //           timestamp: e.timestamp,
  //         }
  //       case 'Sync':
  //         return {
  //           blockNumber: e.blockNumber,
  //           transactionHash: e.transactionHash,
  //           reserved0: e.returnValues.reserve0,
  //           reserved1: e.returnValues.reserve1,
  //           chainId: e.chainId,
  //           methodId: e.methodId,
  //           timestamp: e.timestamp,
  //         }
  //       case 'Approval':
  //         return {
  //           blockNumber: e.blockNumber,
  //           transactionHash: e.transactionHash,
  //           owner: e.returnValues.owner,
  //           spender: e.returnValues.spender,
  //           value: e.returnValues.value,
  //           chainId: e.chainId,
  //           methodId: e.methodId,
  //           timestamp: e.timestamp,
  //         }
  //       case 'Transfer':
  //         return {
  //           blockNumber: e.blockNumber,
  //           transactionHash: e.transactionHash,
  //           user: e.returnValues.from,
  //           recipient: e.returnValues.to,
  //           value: e.returnValues.value,
  //           chainId: e.chainId,
  //           methodId: e.methodId,
  //           timestamp: e.timestamp,
  //         }
  //       case 'Mint':
  //         return {
  //           blockNumber: e.blockNumber,
  //           transactionHash: e.transactionHash,
  //           user: e.returnValues.sender,
  //           amount0: e.returnValues.amount0,
  //           amount1: e.returnValues.amount1,
  //           chainId: e.chainId,
  //           methodId: e.methodId,
  //           timestamp: e.timestamp,
  //         }
  //       case 'Burn':
  //         return {
  //           blockNumber: e.blockNumber,
  //           transactionHash: e.transactionHash,
  //           user: e.returnValues.sender,
  //           amount0: e.returnValues.amount0,
  //           amount1: e.returnValues.amount1,
  //           chainId: e.chainId,
  //           methodId: e.methodId,
  //           timestamp: e.timestamp,
  //         }
  //       default:
  //         break
  //     }
  //   })
  return formattedObject
}

export const formatedLendData = (res) => {
  let formattedObject = res.map((e) => {
    let newObj = {
      blockNumber: e.blockNumber,
      transactionHash: e.transactionHash,
      user: e.returnValues.minter,
      tokenAmount: e.returnValues.tokenAmount,
      assetAmount: e.returnValues.assetAmount,
      price: e.returnValues.price,
      chainId: e.chainId,
      methodId: e.methodId,
      timestamp: e.timestamp
    }
    return newObj
  })
  return formattedObject
}

export const formatedP2PData = (res) => {
  let formattedObject = res.map((e) => {
    let newObj = {
      blockNumber: e.blockNumber,
      transactionHash: e.transactionHash,
      user: e.returnValues.proposedAsset,
      proposedAmount: e.returnValues.proposedAmount,
      askedAsset: e.returnValues.askedAsset,
      askedAmount: e.returnValues.askedAmount,
      chainId: e.chainId,
      methodId: e.methodId,
      timestamp: e.timestamp
    }
    return newObj
  })
  return formattedObject
}

export const formatedBorrowData = (res) => {
  let formattedObject = res.map((e) => {
    let newObj = {
      blockNumber: e.blockNumber,
      transactionHash: e.transactionHash,
      user: e.returnValues.user,
      lender: e.returnValues.lender,
      loanId: e.returnValues.loanId,
      loanToken: e.returnValues.loanToken,
      collateralToken: e.returnValues.collateralToken,
      newPrincipal: e.returnValues.newPrincipal,
      newCollateral: e.returnValues.newCollateral,
      interestRate: e.returnValues.interestRate,
      interestDuration: e.returnValues.interestDuration,
      collateralToLoanRate: e.returnValues.collateralToLoanRate,
      currentMargin: e.returnValues.currentMargin,
      chainId: e.chainId,
      methodId: e.methodId,
      timestamp: e.timestamp
    }
    return newObj
  })
  return formattedObject
}

export const formatedPoolData = (res) => {
  let formattedObject = res.map((e) => {
    let newObj = {
      blockNumber: e.blockNumber,
      transactionHash: e.transactionHash,
      user: e.returnValues.sender,
      amount0: e.returnValues.amount0,
      amount1: e.returnValues.amount1,
      chainId: e.chainId,
      methodId: e.methodId,
      timestamp: e.timestamp
    }
    return newObj
  })
  return formattedObject
}
export const formattedInitialAcquisition = (res) => {
  let formattedObject = res.map((e) => {
    let newObj = {
      blockNumber: e.blockNumber,
      transactionHash: e.transactionHash,
      token: e.returnValues.token,
      tokenAmount: e.returnValues.tokenAmount,
      systemTokenAmount: e.returnValues.systemTokenAmount,
      swapTokenAmount: e.returnValues.swapTokenAmount,
      user: e.returnValues.systemTokenRecipient,
      chainId: e.chainId,
      methodId: e.methodId,
      timestamp: e.timestamp
    }
    return newObj
  })
  return formattedObject
}

const artifactName = (artifactId) => {
  switch (artifactId) {
    case '11':
      return 'Pixel Freeze'
    case '12':
      return 'Bombardo'
    case '13':
      return 'Scale Armor'
    case '14':
      return 'Speed Buff'
    case '15':
      return 'Speed Noober'
    case '16':
      return 'Burger'
    case '17':
      return 'Five Games'
    case '18':
      return 'Ten Games'
    case '19':
      return 'Spasm'
    case '20':
      return 'Mana'
    case '21':
      return 'Digger'
    case '22':
      return 'Joker'
    case '23':
      return 'Sniper'
    case '24':
      return 'Killer'
  }
}

export const formattedGameArtifactData = (res) => {
  let formattedObject = res.map((e) => {
    return {
      id: `${e.transactionHash}-${e.blockNumber}`,
      block_number: e.blockNumber,
      transaction_hash: e.transactionHash,
      snake_id: e.returnValues.snakeId,
      artifact_id: e.event === 'ApplyDiggerArtifact' ? 21 : e.returnValues.artifactId,
      name: e.event === 'ApplyDiggerArtifact' ? 'Digger' : artifactName(e.returnValues.artifactId),
      amount: e.event === 'ApplyDiggerArtifact' ? e.returnValues.amount / 10 ** 18 : 0,
      applying_time: e.returnValues.timestamp * 1000,
      chainId: e.chainId,
      event: e.event
    }
  })
  return formattedObject
}
