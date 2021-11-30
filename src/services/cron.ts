//@ts-nocheck
import cron from 'node-cron'
import { writeContracts } from './processData'

const contractMethodIds = [1] // order contract methods

export const run = async () => {
  for (const methodId of contractMethodIds) {
    await writeContracts(methodId)
  }
}

export const Cron = () => {
  const defaultCronExpression = "*/15 * * * *"
  run()
  cron.schedule(process.env.CRON || defaultCronExpression, () => {
    run()
  })
}
