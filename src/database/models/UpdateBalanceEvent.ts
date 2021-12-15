import DataType from 'sequelize'

import { Model } from '../types/model.model'

export default (sequelize: Model) => {
  const UpdateBalanceEvent = sequelize.define(
    'UpdateBalanceEvent',
    {
      id: {
        type: DataType.STRING,
        unique: true,
        primaryKey: true,
        allowNull: false,
        field: 'id'
      },
      address: { type: DataType.STRING, field: 'address' },
      transactionHash: { type: DataType.STRING, field: 'transactionHash' },
      snakeId: { type: DataType.STRING, field: 'snakeId' },
      oldGameBalance: { type: DataType.STRING, field: 'oldGameBalance' },
      newGameBalance: { type: DataType.STRING, field: 'newGameBalance' },
      updater: { type: DataType.STRING, field: 'updater' },
      artifactId: { type: DataType.STRING, field: 'artifactId' },
      event: { type: DataType.STRING, field: 'event' },
      blockNumber: { type: DataType.INTEGER, field: 'blockNumber' },
      timestamp: { type: DataType.BIGINT, field: 'timestamp' },
      chainId: { type: DataType.INTEGER, field: 'chainId' }
    },
    {
      tableName: 'updateBalanceEvent',
      timestamps: false
    }
  )
  return UpdateBalanceEvent
}
