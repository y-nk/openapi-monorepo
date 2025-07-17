import { generateOpenApiSpec } from '@acme/services'
import { filterLogLevels } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'

import { AppModule } from './app'

export const app = await NestFactory.create(AppModule, {
  logger: filterLogLevels(import.meta.env.LOG_LEVEL ?? '>=debug'),
}).then(async app => {
  if (!import.meta.env.PROD) {
    await generateOpenApiSpec(app, './generated')
  }

  return app
})

if (import.meta.env.PROD) {
  await app.listen(3000, '0.0.0.0')
}
