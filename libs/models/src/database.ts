import { drizzle, NodePgDatabase } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'

import { users } from './users/schema'

const schema = { users }

export function createDrizzleClient(connectionString: string) {
  const pool = new Pool({ connectionString })
  return drizzle(pool, { casing: 'snake_case', schema }) satisfies PostgresDB
}

// Note: manual stitching the drizzle type to a class for convenient injection
export class PostgresDB extends NodePgDatabase<typeof schema> {}
