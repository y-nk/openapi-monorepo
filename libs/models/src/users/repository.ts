import { Injectable } from '@nestjs/common'
import { eq } from 'drizzle-orm'

import { PostgresDB } from '../database'
import { users } from './schema'

@Injectable()
export class UserRepository {
  constructor(private db: PostgresDB) {}

  async findAll() {
    return this.db.query.users.findMany()
  }

  async findById(id: string) {
    return this.db.query.users.findFirst({
      where: eq(users.id, id),
    })
  }

  async createUser(userData: typeof users.$inferInsert) {
    const [createdUser] = await this.db.insert(users).values(userData).returning()
    return createdUser
  }

  async updateUser(id: string, userData: Partial<typeof users.$inferInsert>) {
    const [updatedUser] = await this.db.update(users).set(userData).where(eq(users.id, id)).returning()
    return updatedUser
  }
}
