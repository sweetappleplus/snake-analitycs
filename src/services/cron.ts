//@ts-nocheck
import cron from "node-cron"
import {

    writeContracts
} from "../services/saveData"
import getTokensAmount from "../methods/mk3.0/referals/getTokenAmount";
import {writeAnalitycs} from '../services/SwapDB'
const contractMethodIds = [
  // some
] // order contract methods

export const run = async () => {

  for (const methodId of contractMethodIds) {
    await writeContracts(methodId)
  }
}

export const Cron = () => {
  run()
  // cron.schedule("* */12 * * *", () => {
  //   run()
  // })
}
