//@ts-nocheck
import cron from 'node-cron'
import { writeContracts } from './processData'

const contractMethodIds = [1, 2] // order contract methods

export const run = async () => {
  for (const methodId of contractMethodIds) {
    await writeContracts(methodId)
  }
}

export const Cron = () => {
  const defaultCronExpression = '*/2 * * * *'
  run()
  cron.schedule(process.env.CRON || defaultCronExpression, () => {
    run()
  })
}
