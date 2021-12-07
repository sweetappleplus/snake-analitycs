// @ts-ignore
import db from '../database/models'
import { Sequelize, Op } from 'sequelize'
import { artifactHandler } from '../utils/handleArtifact'

export const artifactsResolver = async () => {
  await writeArtifacts()
}

export const writeArtifacts = async () => {
  const chains = [56, 97]
  for (const chain of chains) {
    const events = await db.ArtifactEvent.findAll({
      attributes: {
        exclude: ['methodId']
      },
      where: { chainId: chain, isHandled: false },
      order: Sequelize.col('blockNumber')
    })

    await artifactHandler(events, chain)
  }
}
