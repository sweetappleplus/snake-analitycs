import chain from "./chain"

import {DateScalar} from "./scalar/dateScalar"

export const resolvers = [
  chain,
  { Date: DateScalar },
]
