// @ts-nocheck
import db from '../database/models'

export const serviceFunc = async () => {
//   const mysteryboxArtifacts = await db.MysteryBoxArtifact.findAll()
  const bombArtifacts = await db.BombArtifact.findAll()

//   for (let artifact of mysteryboxArtifacts) {
//       console.log(artifact)
//       let test = []
//       const event = await db.ArtifactEvent.findOne({
//           where: {
//               applyingTime: +artifact.applyingTime,
//               snakeId: artifact.snakeId.toString()
//           }
//       })
//       if (event) {
//           try {
//               await db.MysteryBoxArtifact.update({
//               id: event.transactionHash,
//               user: event.user
//             }, {
//                 where: {
//                     id: artifact.id
//                 }
//             })
//           } catch (error) {
//               test.push(artifact.id)
//           }
//       }
//   }
  for (let artifact of bombArtifacts) {
      console.log(artifact)
      const event = await db.ArtifactEvent.findOne({
          where: {
              applyingTime: +artifact.applyingTime,
              snakeId: artifact.snakeId.toString()
          }
      })
      if (event) {
          await db.BombArtifact.update({
              id: event.transactionHash,
              user: event.user
          }, {
              where: {
                    id: artifact.id
                }
          })
      }
  }
}