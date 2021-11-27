// @ts-nocheck
require("dotenv").config()
import http from "http"
import express, { Application } from "express"
import { ApolloServer, Config } from "apollo-server-express"
import cors from "cors"

import schema from "./schema"
import models from "./database/models"

const PORT = process.env.PORT || 3000

const app: Application = express()

app.use("*", cors())

const config: Config = {
  schema: schema,
  context: ({ req }) => ({ req, models }),
  // subscriptions: {
  // path: "/graphql",
  onConnect: () => {
    // onConnect: (connectionParams: any, webSocket) => {
    //   console.log("connectionParams", connectionParams)
    console.log("connected")
    // if (connectionParams.token) {
    //   console.log('token')
    //   return true;
    // }
    // throw new Error('Missing auth token!');
  },
  onDisconnect: () => {
    console.log("disconected")
  },
  // },
  introspection: true,
  playground: true,
}

const server: ApolloServer = new ApolloServer(config)

server.applyMiddleware({
  app,
  path: "/graphql",
})

const httpServer = http.createServer(app)
server.installSubscriptionHandlers(httpServer)

httpServer.listen(PORT, () => {
  console.log(`🚀 Server readys at http://localhost:${PORT}/graphql`)
})
