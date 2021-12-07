import DataType from 'sequelize'

import { Model } from '../types/model.model'

export default (sequelize: Model) => {
  const WithdrawnEvent = sequelize.define(
    'WithdrawnEvent',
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
      tokenId: { type: DataType.INTEGER, field: 'tokenId' },
      amount: { type: DataType.BIGINT, field: 'amount' },
      amountFull: { type: DataType.STRING, field: 'amountFull' },
      to: { type: DataType.STRING, field: 'to' },
      event: { type: DataType.STRING, field: 'event' },
      blockNumber: { type: DataType.INTEGER, field: 'blockNumber' },
      timestamp: { type: DataType.BIGINT, field: 'timestamp' },
      chainId: { type: DataType.INTEGER, field: 'chainId' }
    },
    {
      tableName: 'withdrawnEvent',
      timestamps: false
    }
  )
  return WithdrawnEvent
}
