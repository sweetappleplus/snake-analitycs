import DataType from 'sequelize'

import { Model } from '../types/model.model'

export default (sequelize: Model) => {
  const GameArtifact = sequelize.define(
    'GameArtifact',
    {
      id: {
        type: DataType.STRING,
        unique: true,
        primaryKey: true,
        allowNull: false,
        field: 'id'
      },
      blockNumber: { type: DataType.INTEGER, field: 'blockNumber' },
      transactionHash: { type: DataType.STRING, field: 'transactionHash' },
      snakeId: { type: DataType.INTEGER, field: 'snakeId' },
      artifactId: { type: DataType.INTEGER, field: 'artifactId' },
      name: { type: DataType.STRING, field: 'name' },
      amount: { type: DataType.FLOAT, defaultValue: 0, field: 'amount' },
      applyingTime: { type: DataType.DATE, field: 'applyingTime' },
      chainId: { type: DataType.INTEGER, field: 'chainId' },
      event: { type: DataType.STRING, field: 'event' }
    },
    {
      tableName: 'gameArtifact',
      timestamps: false
    }
  )
  return GameArtifact
}
