import type { AmqpConnection } from '@golevelup/nestjs-rabbitmq'
import { Injectable } from '@nestjs/common'

export type Messages = {
  topic: any
}

@Injectable()
export class AmqpPublish {
  constructor(private connection: AmqpConnection) {}

  async send<T extends keyof Messages>(topic: T, message: Messages[T]) {
    return this.connection.publish('', topic, message)
  }
}
