import { Global, Module } from '@nestjs/common'

import { MailerConfig } from './config'
import { Mailer } from './service'

@Global()
@Module({
  providers: [MailerConfig, Mailer],
  exports: [Mailer],
})
export class AmqpModule {}
