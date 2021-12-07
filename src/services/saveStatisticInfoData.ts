// @ts-nocheck
import db from '../database/models'
import { Sequelize, Op } from 'sequelize'

const setDefault = async (event) => {
  const dayID = parseInt(event.timestamp / 86400000)
  let dayData = await db.StatisticInfoDayData.findByPk(dayID)
  let dayStartTimestamp = dayID * 86400000

  if (dayData === null) {
    const newDayData: any = {}

    newDayData.id = dayID
    newDayData.date = dayStartTimestamp
    newDayData.withdrawn = 0
    newDayData.mysteryBoxArtifactCount = 0
    newDayData.bombArtifactCount = 0
    newDayData.bombArtifactIsDestroyedCount = 0
    newDayData.mysteryBoxPrizeAmount = 0
    newDayData.withdrawnCount = 0
    newDayData.chainId = event.chainId
    newDayData.methodId = event.methodId

    dayData = await db.StatisticInfoDayData.create(newDayData)
  }

  return dayData
}
const checkWithdrawn = async (events) => {
  for (let event of events) {
    const network = event.chainId === 56 ? 'Main' : 'Test'
    let statisticInfo = await db.StatisticInfo.findOne({
      where: {
        id: 1
      },
    })
    const dayData = await setDefault(event)

    await db.StatisticInfoDayData.update({
      withdrawn: +dayData.withdrawn + +event.amount,
      withdrawnCount: +dayData.withdrawnCount + 1
    }, {
      where: {
        id: dayData.id
      }
    })
    await db.StatisticInfo.update({
      withdrawn: +statisticInfo.withdrawn + +event.amount,
      withdrawnCount: +statisticInfo.withdrawnCount + 1
    }, {
      where: {
        id: 1
      }
    })
    await db.StartBlock.update({blockNumber: event.blockNumber}, {
      where: {
        contract: `statisticInfo${network}`
      }
    })
  }
}
const checkMysteryBox = async (events) => {
  for (let event of events) {
    const network = event.chainId === 56 ? 'Main' : 'Test'
    let statisticInfo = await db.StatisticInfo.findOne({
      where: {
        id: 1
      },
    })
    const dayData = await setDefault(event)
    await db.StatisticInfoDayData.update({
      mysteryBoxArtifactCount: +dayData.mysteryBoxArtifactCount + 1,
      mysteryBoxPrizeAmount: +dayData.mysteryBoxPrizeAmount + +event.prizeAmount
    }, {
      where: {
        id: dayData.id
      }
    })
    await db.StatisticInfo.update({
      mysteryBoxArtifactCount: statisticInfo.mysteryBoxArtifactCount + 1,
      mysteryBoxPrizeAmount: +statisticInfo.mysteryBoxPrizeAmount + +event.prizeAmount
    }, {
      where: {
        id: 1
      }
    })
    await db.StartBlock.update({blockNumber: event.blockNumber}, {
      where: {
        contract: `mysteryBox${network}`
      }
    })
  }
}
const checkBomb = async (events) => {
  for (let event of events) {
    const network = event.chainId === 56 ? 'Main' : 'Test'
    let statisticInfo = await db.StatisticInfo.findOne({
      where: {
        id: 1
      },
    })
    const dayData = await setDefault(event)

    const isDestroyedCount = event.isDestroyed ? +dayData.bombArtifactIsDestroyedCount + 1 : +dayData.bombArtifactIsDestroyedCount
    await db.StatisticInfoDayData.update({
      bombArtifactCount: dayData.bombArtifactCount + 1,
      bombArtifactIsDestroyedCount: isDestroyedCount
    }, {
      where: {
        id: dayData.id
      }
    })
    await db.StatisticInfo.update({
      bombArtifactCount: statisticInfo.bombArtifactCount + 1,
      bombArtifactIsDestroyedCount: event.isDestroyed ? +statisticInfo.bombArtifactIsDestroyedCount + 1 : +statisticInfo.bombArtifactIsDestroyedCount
    }, {
      where: {
        id: statisticInfo.id
      }
    })
    await db.StartBlock.update({blockNumber: event.blockNumber}, {
      where: {
        contract: `bomb${network}`
      }
    })
  }
}
const checkDayData = async (eventsObj: any) => {
  const { withdrawnEvents, bombEvents, mysteryBoxEvents } = eventsObj
  let statisticInfo = await db.StatisticInfo.findOne({
    where: {
      id: 1
    },
  })
  if (statisticInfo === null) {
    const newInfoData: any = {}

    newInfoData.withdrawn = 0
    newInfoData.mysteryBoxArtifactCount = 0
    newInfoData.bombArtifactCount = 0
    newInfoData.bombArtifactIsDestroyedCount = 0
    newInfoData.mysteryBoxPrizeAmount = 0


    statisticInfo = await db.StatisticInfo.create(newInfoData)
  }
  console.log('statisticInfo: ', statisticInfo, statisticInfo.id);
  await checkWithdrawn(withdrawnEvents)
  await checkMysteryBox(mysteryBoxEvents)
  await checkBomb(bombEvents)
}

export const stackingPoolResolver = async () => {
  const chains = [56, 97]
  for (const chain of chains) {
    const network = chain === 56 ? 'Main' : 'Test'
    const [lastBlock] = await db.StartBlock.findOrCreate({
      where: {
        contract: `statisticInfo${network}`
      },
      defaults: {
        blockNumber: 0
      }
    })
    const withdrawnEvents = await db.WithdrawnEvent.findAll(
      {
        attributes: {
          exclude: ['methodId']
        },
        where: {
          blockNumber: { [Op.gt]: lastBlock.blockNumber },
          chainId: chain,
        }
      }
    )
    const [lastBlockMysteryBox] = await db.StartBlock.findOrCreate({
      where: {
        contract: `mysteryBox${network}`
      },
      defaults: {
        blockNumber: 0
      }
    })
    const mysteryBoxEvents = await db.MysteryBoxArtifact.findAll(
      {
        attributes: {
          exclude: ['methodId']
        },
        where: {
          chainId: chain,
          blockNumber: { [Op.gt]: lastBlockMysteryBox.blockNumber || 0 }
        }
      }
    )
    const [lastBlockBomb] = await db.StartBlock.findOrCreate({
      where: {
        contract: `bomb${network}`
      },
      defaults: {
        blockNumber: 0
      }
    })
    const bombEvents = await db.BombArtifact.findAll(
      {
        attributes: {
          exclude: ['methodId']
        },
        where: {
          chainId: chain,
          blockNumber: { [Op.gt]: lastBlockBomb.blockNumber || 0 }
        }
      }
    )
    if (withdrawnEvents.length || bombEvents.length || mysteryBoxEvents.length) {
      await checkDayData({withdrawnEvents, bombEvents, mysteryBoxEvents, network})
    }
  }
}
