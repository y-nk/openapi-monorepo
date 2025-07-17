import { SchemaObjectFactory } from '@nestjs/swagger/dist/services/schema-object-factory'
import { createSchema } from 'zod-openapi'
import { isZodDto } from '../validator'

type Patched = {
  __exploreModelSchema?: SchemaObjectFactory['exploreModelSchema']
  exploreModelSchema: SchemaObjectFactory['exploreModelSchema']
}

// See: https://github.com/BenLorantfy/nestjs-zod/blob/c7bbd89c4b16ee218caa9dd8648c52423fb67ec4/packages/nestjs-zod/src/openapi/patch.ts
export function patchSchemaObjectFactory() {
  const proto = SchemaObjectFactory.prototype as unknown as Patched

  // if already patched, restore original before proceeding (hmr)
  if (proto.__exploreModelSchema) {
    proto.exploreModelSchema = proto.__exploreModelSchema
  }

  proto.__exploreModelSchema = proto.exploreModelSchema

  proto.exploreModelSchema = function (this: SchemaObjectFactory, type, schemas, schemaRefsStack) {
    if (isZodDto(type)) {
      // Note: implementation is much better in `zod-openapi` so we use this one
      schemas[type.name] = createSchema(type.schema).schema as any
      return type.name
    }

    return proto.__exploreModelSchema!.call(this, type, schemas, schemaRefsStack)
  }
}
