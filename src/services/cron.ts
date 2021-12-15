import { updateMB, getDataFromUGB } from './updateMB';
//@ts-nocheck
import cron from 'node-cron'
import { writeContracts, sendTrophyReward, sendUnicornReward } from './processData'

const contractMethodIds = [1, 2] // order contract methods

export const writeContractsTask = async () => {
  for (const methodId of contractMethodIds) {
    await writeContracts(methodId)
  }
}

export const payTrophyRewardTask = async () => {
  await sendTrophyReward();
}

export const payUnicornRewardTask = async () => {
  await sendUnicornReward();
}

// export const Cron = (task, expression) => {
//   // task()
//   cron.schedule(process.env.CRON || expression, () => {
//     // task()
//   })
// }

export const test = () => {
  getDataFromUGB()
  // task()
  // cron.schedule(process.env.CRON || expression, () => {
    // task()
  // })
}
