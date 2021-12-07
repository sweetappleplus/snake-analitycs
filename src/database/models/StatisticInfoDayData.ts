import DataType from 'sequelize'

import { Model } from '../types/model.model'

export default (sequelize: Model) => {
  const StatisticInfoDayData = sequelize.define(
    'StatisticInfoDayData',
    {
      id: {
        type: DataType.BIGINT,
        unique: true,
        primaryKey: true,
        allowNull: false,
        field: 'id'
      },
      date: { type: DataType.BIGINT, field: 'date' },
      withdrawnCount: { type: DataType.INTEGER, field: 'withdrawnCount' },
      mysteryBoxArtifactCount: { type: DataType.INTEGER, field: 'mysteryBoxArtifactCount' },
      bombArtifactCount: { type: DataType.INTEGER, field: 'bombArtifactCount' },
      bombArtifactIsDestroyedCount: { type: DataType.INTEGER, field: 'bombArtifactIsDestroyedCount' },
      // bombArtifactBonusStakeAmount: { type: DataType.STRING, field: "bombArtifactIsDestroyedCount" },
      mysteryBoxPrizeAmount: { type: DataType.INTEGER, field: 'mysteryBoxPrizeAmount' },
      withdrawn: { type: DataType.BIGINT, field: 'withdrawn' },
      chainId: { type: DataType.INTEGER, field: 'chainId' }
    },
    {
      tableName: 'statisticInfoDayData',
      timestamps: false
    }
  )
  return StatisticInfoDayData
}
