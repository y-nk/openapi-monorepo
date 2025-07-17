import { zodConfig } from '@acme/services'
import z from 'zod'

export class DatabaseConfig extends zodConfig(
  z.object({
    POSTGRES_URL: z.url(),
  }),
) {}
