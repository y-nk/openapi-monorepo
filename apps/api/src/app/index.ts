import { DrizzleModule } from '@acme/models'
import { ZodSerializer, ZodValidator } from '@acme/services'
import { Module } from '@nestjs/common'
import { APP_INTERCEPTOR, APP_PIPE } from '@nestjs/core'

import { AppController } from './controller'

@Module({
  imports: [DrizzleModule],
  providers: [
    {
      provide: APP_PIPE,
      useClass: ZodValidator,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: ZodSerializer,
    },
  ],
  controllers: [AppController],
})
export class AppModule {}
