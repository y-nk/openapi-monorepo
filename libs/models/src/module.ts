import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Global, Logger, Module, type OnModuleInit } from '@nestjs/common'
import { migrate } from 'drizzle-orm/node-postgres/migrator'

import { DatabaseConfig } from './config'
import { createDrizzleClient, PostgresDB } from './database'
import { UserRepository } from './users/repository'

@Global()
@Module({
  providers: [
    DatabaseConfig,
    {
      provide: PostgresDB,
      useFactory({ POSTGRES_URL }: DatabaseConfig) {
        return createDrizzleClient(POSTGRES_URL)
      },
      inject: [DatabaseConfig],
    },
    UserRepository,
  ],
  exports: [PostgresDB, UserRepository],
})
export class DrizzleModule implements OnModuleInit {
  private logger = new Logger(DrizzleModule.name)

  constructor(private db: PostgresDB) {}

  async onModuleInit() {
    this.logger.log('starting migrations...')

    await migrate(this.db, {
      migrationsFolder: join(dirname(fileURLToPath(import.meta.url)), './migrations'),
    })

    this.logger.log('migrations applied!')
  }
}
