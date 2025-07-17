import { RabbitMQModule } from '@golevelup/nestjs-rabbitmq'
import { Global, Module } from '@nestjs/common'
import { RabbitConfig } from './config'
import { AmqpPublish } from './service'

@Global()
@Module({
  imports: [
    RabbitMQModule.forRootAsync({
      useFactory() {
        const { RABBITMQ_URL } = new RabbitConfig()

        return {
          uri: RABBITMQ_URL,
          defaultExchangeType: 'topic',
          enableControllerDiscovery: true,
        }
      },
    }),
  ],

  providers: [AmqpPublish],
  exports: [AmqpPublish],
})
export class AmqpModule {}
