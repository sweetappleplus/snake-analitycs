// @ts-nocheck
import "graphql-import-node"
import { makeExecutableSchema, SchemaDirectiveVisitor } from "graphql-tools"
import { defaultFieldResolver, GraphQLSchema, GraphQLScalarType, Kind } from "graphql"

import { resolvers } from "./resolvers"
import { typeDefs } from "./graphql"

import { decode } from "../utils/getToken"

const schema: GraphQLSchema = makeExecutableSchema({
  typeDefs,
  resolvers,
})

export default schema
