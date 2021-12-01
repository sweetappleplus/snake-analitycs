import DataType from "sequelize"

import { Model } from "../types/model.model"

export default (sequelize: Model) => {
  const PendingArtifact = sequelize.define(
    "PendingArtifact",
    {
      id: {
        type: DataType.STRING,
        unique: true,
        primaryKey: true,
        allowNull: false,
        field: "id",
      },
      snakeId: { type: DataType.INTEGER, field: "snakeId" },
      blockNumber: { type: DataType.INTEGER, field: "blockNumber" },
      countTransactions: { type: DataType.INTEGER, field: "countTransactions" },
      applyingTime: { type: DataType.BIGINT, field: "applyingTime" },
      message: { type: DataType.STRING, field: "message" },
      user: { type: DataType.STRING, field: "user" },
      txHash: { type: DataType.STRING, field: "txHash" },
      timestamp: { type: DataType.BIGINT, field: "timestamp" },
      chainId: { type: DataType.INTEGER, field: "chainId" },
    },
    {
      tableName: "pendingArtifact",
      timestamps: false,
    }
  )
  return PendingArtifact
}
