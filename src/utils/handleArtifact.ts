// @ts-nocheck
import db from '../database/models'
import { isHandledArtifactEvents } from '../constants/artifacts'
import { networks } from '../constants/networks'
import Web3 from 'web3'
import { contracts } from '../constants/contracts'

function randomInteger(min, max) {
  // случайное число от min до (max+1)
  let rand = min + Math.random() * (max + 1 - min)
  return Math.floor(rand)
}

const handleMysteryBoxArtifactEvent = async (event) => {
  const rangeValue = randomInteger(1, 1000)
  let prizeAmount = 0
  const { snakeId, owner, contract, applyingTime } = event
  if (rangeValue < 501) {
    prizeAmount = randomInteger(1, 18)
  } else if (rangeValue > 500 && rangeValue < 751) {
    prizeAmount = randomInteger(19, 25)
  } else if (rangeValue > 750 && rangeValue < 951) {
    prizeAmount = randomInteger(26, 35)
  } else if (rangeValue > 950 && rangeValue < 971) {
    prizeAmount = randomInteger(36, 50)
  } else if (rangeValue > 970 && rangeValue < 981) {
    prizeAmount = randomInteger(51, 100)
  } else if (rangeValue > 980 && rangeValue < 997) {
    prizeAmount = randomInteger(101, 2000)
  } else {
    prizeAmount = randomInteger(2001, 10000)
  }
  const mysteryBoxId = `${snakeId}-${applyingTime}`
  const mysteryBoxArtifact = await db.MysteryBoxArtifact.findByPk(mysteryBoxId)
  const pendingArtifact = await db.PendingArtifact.findByPk(`${mysteryBoxId}-${event.event}`)

  if (mysteryBoxArtifact) {
    await db.ArtifactEvent.update(
      { isHandled: true },
      { where: { id: `${event.transactionHash}-${event.blockNumber}` } }
    )
    if (pendingArtifact) await db.PendingArtifact.destroy({ where: { id: pendingArtifact.id } })
    return console.log('MysteryBox already applied, txHash:', mysteryBoxArtifact.transactionHash)
  }
  try {
    // prizeAmount = (prizeAmount * (10 ** 18)).toString()
    let prizeAmountToContract = '0x' + (prizeAmount * 10 ** 18).toString(16)
    // console.log('mysterybox params =============', parseInt(snakeId), prizeAmount, prizeAmountToContract, 1);
    const result = await contract.methods.updateGameBalance(parseInt(snakeId), prizeAmountToContract, 1).send({
      from: owner,
      gas: 500000,
      gasPrice: '0x37e11d600'
    })

    if (result) {
      const newMysteryBoxArtifact = {
        snakeId,
        prizeAmount,
        applyingTime,
        id: mysteryBoxId,
        transactionHash: result.transactionHash,
        chainId: event.chainId,
        timestamp: new Date().getTime(),
        user: event.user,
        blockNumber: event.blockNumber
      }
      await db.MysteryBoxArtifact.create(newMysteryBoxArtifact)
      await db.ArtifactEvent.update(
        { isHandled: true },
        { where: { id: `${event.transactionHash}-${event.blockNumber}` } }
      )
      if (pendingArtifact) await db.PendingArtifact.destroy({ where: { id: pendingArtifact.id } })
    }
  } catch (error) {
    console.log('tx Error: :', error, error?.transactionHash)
    const newPending = {
      id: `${mysteryBoxId}-${event.event}`,
      snakeId,
      applyingTime,
      chainId: event.chainId,
      timestamp: event.timestamp,
      message: `${error?.message}`,
      txHash: error?.transactionHash || event.transactionHash,
      user: event.user,
      countTransactions: 1,
      blockNumber: event.blockNumber
    }
    if (!pendingArtifact) await db.PendingArtifact.create(newPending)
    if (pendingArtifact) {
      await db.PendingArtifact.update(
        {
            countTransactions: pendingArtifact.countTransactions + 1,
            txHash: error?.transactionHash || event.transactionHash,
            message: `${error?.message}`,
        },
        { where: { id: pendingArtifact.id } }
      )
    }
  }
}

const handleBombArtifactEvent = async (event) => {
  const { snakeId, owner, contract, applyingTime } = event
  const rangeVariant = randomInteger(1, 10)
  let isDestroyed = false
  const bombId = `${snakeId}-${applyingTime}`
  const bombArtifact = await db.BombArtifact.findByPk(bombId)
  const pendingArtifact = await db.PendingArtifact.findByPk(`${bombId}-${event.event}`)

  if (bombArtifact) {
    await db.ArtifactEvent.update(
      { isHandled: true },
      { where: { id: `${event.transactionHash}-${event.blockNumber}` } }
    )
    if (pendingArtifact) await db.PendingArtifact.destroy({ where: { id: pendingArtifact.id } })
    return console.log('Bomb already applied, txHash:', bombArtifact.transactionHash)
  }
  const snakeStats = await contract.methods.getSnakeStats(snakeId).call()
  const { StakeAmount } = snakeStats

  const newBombArtifact = {
    snakeId,
    id: bombId,
    applyingTime,
    chainId: event.chainId,
    timestamp: new Date().getTime(),
    user: event.user,
    stakeAmount: StakeAmount,
    blockNumber: event.blockNumber
  }
  try {
    if (rangeVariant < 5) {
      // console.log('bomb sa:', StakeAmount);
      const result = await contract.methods.updateStakeAmount(snakeId, StakeAmount, true, 3).send({
        from: owner,
        gas: 500000,
        gasPrice: 15000000000
      })
      if (result) {
        newBombArtifact.isDestroyed = false
        newBombArtifact.isDestroyed = false
        newBombArtifact.transactionHash = result.transactionHash
        await db.BombArtifact.create(newBombArtifact)
        await db.ArtifactEvent.update(
          { isHandled: true },
          { where: { id: `${event.transactionHash}-${event.blockNumber}` } }
        )

        if (pendingArtifact) await db.PendingArtifact.destroy({ where: { id: pendingArtifact.id } })
      }
    } else if (rangeVariant === 5) {
      const newStakeAmount = '0x' + (+StakeAmount * 1.7).toString(16)
      // console.log('bomb sa x1.7:', newStakeAmount);
      const result = await contract.methods.updateStakeAmount(snakeId, newStakeAmount, true, 3).send({
        from: owner,
        gas: 500000,
        gasPrice: 15000000000
      })
      if (result) {
        newBombArtifact.isDestroyed = false
        newBombArtifact.stakeAmount = newStakeAmount
        newBombArtifact.transactionHash = result.transactionHash
        await db.BombArtifact.create(newBombArtifact)
        await db.ArtifactEvent.update(
          { isHandled: true },
          { where: { id: `${event.transactionHash}-${event.blockNumber}` } }
        )
        if (pendingArtifact) await db.PendingArtifact.destroy({ where: { id: pendingArtifact.id } })
      }
    } else {
      const result = await contract.methods.updateStakeAmount(snakeId, '0', false, 3).send({
        from: owner,
        gas: 500000,
        gasPrice: 15000000000
      })
      if (result) {
        newBombArtifact.isDestroyed = true
        newBombArtifact.stakeAmount = '0'
        newBombArtifact.transactionHash = result.transactionHash
        await db.BombArtifact.create(newBombArtifact)
        await db.ArtifactEvent.update(
          { isHandled: true },
          { where: { id: `${event.transactionHash}-${event.blockNumber}` } }
        )
        if (pendingArtifact) await db.PendingArtifact.destroy({ where: { id: pendingArtifact.id } })
      }
    }
  } catch (error) {
    console.log('tx Error: ', error)
    const newPending = {
      id: `${bombId}-${event.event}`,
      snakeId,
      applyingTime,
      chainId: event.chainId,
      timestamp: event.timestamp,
      message: `${error?.message}`,
      txHash: error?.transactionHash || event.transactionHash,
      user: event.user,
      countTransactions: 1,
      blockNumber: event.blockNumber
    }
    if (!pendingArtifact) await db.PendingArtifact.create(newPending)
    if (pendingArtifact) {
      await db.PendingArtifact.update(
        {
            countTransactions: pendingArtifact.countTransactions + 1,
            txHash: error?.transactionHash || event.transactionHash,
        },
        { where: { id: pendingArtifact.id } }
      )
    }
  }
}

const handleTrophyArtifactEvent = async (event) => {
    const { snakeId, owner, contract, applyingTime, transactionHash, user } = event;
    const rangeVariant = randomInteger(1, 3)
    let isWinning = rangeVariant == 3 ? true : false;
    const id = `${snakeId}-${applyingTime}`

    const newTrophyArtifact = {
        snakeId,
        id,
        transactionHash,
        user,
        applyingTime,
        applyingDate: new Date(parseInt(event.timestamp)),
        chainId: event.chainId,
        isWinning,
        timestamp: event.timestamp,
        blockNumber: event.blockNumber,
    }

    await db.TrophyArtifact.create(newTrophyArtifact, { ignoreDuplicates: true })
}

const getHandler = (eventName) => {
  const handlers = {
    ApplyMysteryBoxArtifact: handleMysteryBoxArtifactEvent,
    ApplyBombArtifact: handleBombArtifactEvent,
    ApplyTrophyArtifact: handleTrophyArtifactEvent
  }

  return handlers[eventName]
}

export const artifactHandler = async (events, chainId) => {
  const network = chainId === 56 ? networks.bsc_main : networks.bsc_test
  const web3 = new Web3(network)
  const { NFT_MANAGER } = contracts
  const contract = new web3.eth.Contract(NFT_MANAGER.abi[chainId], NFT_MANAGER.address[chainId])
  const privateKey = process.env.OWNER_PRIVATE_KEY
  const account = web3.eth.accounts.privateKeyToAccount('0x' + privateKey)

  web3.eth.accounts.wallet.add(account)
  web3.eth.defaultAccount = account.address

  for (let event of events) {
    const eventName = event.event

    if (isHandledArtifactEvents(eventName)) {
      const eventHandler = getHandler(eventName)

      event.owner = account.address
      event.contract = contract
      await eventHandler(event, web3)
    }
  }
}
