import DataType from "sequelize"

import { Model } from "../types/model.model"

export default (sequelize: Model) => {
  const TrophyArtifactPayment = sequelize.define(
    "TrophyArtifactPayment",
    {
      id: {
        type: DataType.STRING,
        unique: true,
        primaryKey: true,
        allowNull: false,
        field: "id",
      },
      snakeId: { type: DataType.INTEGER, field: "snakeId" },
      user: { type: DataType.STRING, field: "user" },
      paymentAmount: { type: DataType.BIGINT, field: "paymentAmount" },
      timestamp: { type: DataType.BIGINT, field: "timestamp" },
      chainId: { type: DataType.INTEGER, field: "chainId" },
      transactionHash: { type: DataType.STRING, field: "transactionHash"},
      error: { type: DataType.STRING, field: "error" }
    },
    {
      tableName: "trophyArtifactPayment",
      timestamps: false,
    }
  )
  return TrophyArtifactPayment
}
