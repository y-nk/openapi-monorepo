import {
  applyDecorators,
  CallHandler,
  ExecutionContext,
  Injectable,
  InternalServerErrorException,
  NestInterceptor,
  SetMetadata,
  type Type,
} from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { ApiOkResponse } from '@nestjs/swagger'
import { map } from 'rxjs/operators'
import z from 'zod'

import { isZodDto } from '../validator'

type ZodSerializerOptions = {
  schema: z.ZodObject
  isArray: boolean
}

function isSerializerOptions(maybeOptions: any): maybeOptions is ZodSerializerOptions {
  return maybeOptions && maybeOptions.schema instanceof z.ZodObject && typeof maybeOptions.isArray === 'boolean'
}

@Injectable()
export class ZodSerializer implements NestInterceptor {
  constructor(private reflector: Reflector) {}

  intercept(context: ExecutionContext, next: CallHandler) {
    const options = this.reflector.getAllAndOverride('ZodSerializer', [context.getHandler(), context.getClass()])

    return next.handle().pipe(
      map(data => {
        if (data === null || data === undefined || !isSerializerOptions(options)) {
          return data
        }

        if (Array.isArray(data) !== options.isArray) {
          throw new InternalServerErrorException('serialization failure')
        }

        const allowedKeys = Object.keys(options.schema.shape)

        return Array.isArray(data)
          ? data.map(item => this.serialize(item, options.schema, allowedKeys))
          : this.serialize(data, options.schema, allowedKeys)
      }),
    )
  }

  // See: https://github.com/colinhacks/zod/issues/47#issuecomment-625474975
  serialize(data: unknown, schema: z.ZodObject, allowedKeys: string[]) {
    return Object.fromEntries(Object.entries(schema.parse(data)).filter(([k]) => allowedKeys.includes(k)))
  }
}

export function Serialize(dtoOrArray: Type<any> | [Type<any>]) {
  const isArray = Array.isArray(dtoOrArray)
  const dto = isArray ? dtoOrArray[0] : dtoOrArray

  if (!isZodDto(dto)) {
    throw new InternalServerErrorException('invalid zod serializer (use zodDto)')
  }

  return applyDecorators(
    ApiOkResponse({ type: dto, isArray } as any),
    SetMetadata('ZodSerializer', { schema: dto.schema, isArray }),
  )
}
