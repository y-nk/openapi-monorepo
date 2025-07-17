import { type ArgumentMetadata, BadRequestException, Injectable, type PipeTransform } from '@nestjs/common'
import z from 'zod'

export function isZodDto(maybeZodDto: any): maybeZodDto is { name: string; schema: z.ZodObject } {
  return maybeZodDto.isZodDto
}

export function zodDto<T>(schema: z.ZodType<T>) {
  return class {
    static isZodDto = true
    static schema = schema
  } as unknown as { new (): T }
}

@Injectable()
export class ZodValidator implements PipeTransform {
  transform(value: unknown, { metatype }: ArgumentMetadata) {
    if (!isZodDto(metatype)) {
      return value
    }

    const parsed = metatype.schema.safeParse(value)

    if (!parsed.success) {
      const { message, issues } = parsed.error
      throw new BadRequestException({ message, issues })
    }

    return parsed.data
  }
}
