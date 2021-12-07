import DataType from 'sequelize'

import { Model } from '../types/model.model'

export default (sequelize: Model) => {
  const StatisticInfo = sequelize.define(
    'StatisticInfo',
    {
      id: {
        type: DataType.INTEGER,
        unique: true,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
        field: 'id'
      },
      mysteryBoxArtifactCount: { type: DataType.INTEGER, field: 'mysteryBoxArtifactCount' },
      bombArtifactCount: { type: DataType.INTEGER, field: 'bombArtifactCount' },
      withdrawnCount: { type: DataType.INTEGER, field: 'withdrawnCount' },
      bombArtifactIsDestroyedCount: { type: DataType.INTEGER, field: 'bombArtifactIsDestroyedCount' },
      bombArtifactBonusStakeAmount: { type: DataType.STRING, field: 'bombArtifactIsDestroyedCount' },
      mysteryBoxPrizeAmount: { type: DataType.INTEGER, field: 'mysteryBoxPrizeAmount' },
      withdrawn: { type: DataType.BIGINT, field: 'withdrawn' },
      chainId: { type: DataType.INTEGER, field: 'chainId' }
    },
    {
      tableName: 'statisticInfo',
      timestamps: false
    }
  )
  return StatisticInfo
}
