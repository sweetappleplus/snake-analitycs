// @ts-nocheck
import { test } from './../../services/cron';
import { Sequelize } from 'sequelize'
import Chain from './Chain'
import StartBlock from './StartBlock'
import ArtifactEvent from './ArtifactEvent'
import MysteryBoxArtifact from './MysteryBoxArtifact'
import PendingArtifact from './PendingArtifact'
import BombArtifact from './BombArtifact'
import StatisticInfo from './StatisticInfo'
import StatisticInfoDayData from './StatisticInfoDayData'
import WithdrawnEvent from './WithdrawnEvent'
import TrophyArtifact from './TrophyArtifact'
import TrophyArtifactPayment from './TrophyArtifactPayment'
import Agregated from './Agregated'
// import { Cron, writeContractsTask, payTrophyRewardTask, payUnicornRewardTask  } from '../../services/cron'
import { fillSystemTables } from '../../services/fillSystemTables'
import UnicornArtifactPayment from './UnicornArtifactPayment'
import UpdateBalanceEvent from './UpdateBalanceEvent'

let db: any = {}

const sequelize = new Sequelize(
  process.env.POSTGRES_DB || 'snakeAnalitycs',
  process.env.POSTGRES_USER || 'goodt1me',
  process.env.POSTGRES_PASSWORD || 'PostgreSQL',
  {
    host: process.env.POSTGRES_HOST || 'localhost',
    port: process.env.PORT_DB || 5432,
    dialect: 'postgres',
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false
      }
    },
    query: {
      raw: true
    },
    define: {
      freezeTableName: true
    },
    pool: {
      max: 20,
      min: 0,
      acquire: 180000,
      idle: 10000
    }
  }
)

// const sequelize = new Sequelize(
//   process.env.POSTGRES_DB || 'snakeAnalitycs',
//   process.env.POSTGRES_USER || 'goodt1me',
//   process.env.POSTGRES_PASSWORD || 'PostgreSQL',
//   {
//     host: process.env.POSTGRES_HOST || 'localhost',
//     port: 5432,
//     dialect: 'postgres',
//     query: {
//       raw: true
//     },
//     define: {
//       freezeTableName: true
//     },
//     pool: {
//       max: 20,
//       min: 0,
//       acquire: 180000,
//       idle: 10000
//     }
//   }
// )

Sequelize.postgres.DECIMAL.parse = function (value) {
  return parseFloat(value)
}

var models = [
  Chain,
  StartBlock,
  ArtifactEvent,
  MysteryBoxArtifact,
  BombArtifact,
  TrophyArtifact, 
  PendingArtifact,
  StatisticInfo,
  WithdrawnEvent,
  StatisticInfoDayData,
  Agregated, 
  TrophyArtifactPayment,
  UnicornArtifactPayment,
  UpdateBalanceEvent
]

// Initialize models
models.forEach((model) => {
  const seqModel = model(sequelize)
  db[seqModel.name] = seqModel
})

// Apply associations
Object.keys(db).forEach((key) => {
  if ('associate' in db[key]) {
    db[key].associate(db)
  }
})

sequelize.sync().then(() => {
  // fillSystemTables()
  test()
  // Cron(writeContractsTask, "*/2 * * * *")
  // Cron(payTrophyRewardTask, "0 12 * * 7")
  // Cron(payUnicornRewardTask, "0 12 * * 7")
})

db.sequelize = sequelize
db.Sequelize = Sequelize

export default db
