//@ts-nocheck
import db from "../database/models"

export const fillSystemTables = async () => {
  const chains = [
    { id: 56, chainTitle: "Binance Main" },
    { id: 97, chainTitle: "Binance Testnet" },
  ]
  const methods = [

  ]

  await db.Chain.bulkCreate(chains, { ignoreDuplicates: true })
  // await db.Method.bulkCreate(methods, { ignoreDuplicates: true })
}
