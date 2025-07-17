import { mkdir, writeFile } from 'node:fs/promises'
import type { INestApplication } from '@nestjs/common'
import { SwaggerModule } from '@nestjs/swagger'

import { patchSchemaObjectFactory } from './patchSchemaObjectFactory'

export async function generateOpenApiSpec(app: INestApplication, exportTo = '.') {
  patchSchemaObjectFactory()

  const document = SwaggerModule.createDocument(
    app,
    {
      openapi: '3.0.0',
      info: {
        title: '',
        version: '1.0.0',
      },
    },
    {
      operationIdFactory: (_, methodKey) => methodKey,
    },
  )

  await mkdir(exportTo, { recursive: true })
  await writeFile(`${exportTo}/openapi.ts`, `export default ${JSON.stringify(document)}`)

  console.info('openapi spec generated!')
}
