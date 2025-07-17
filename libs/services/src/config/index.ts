import type z from 'zod'

declare global {
  interface ImportMeta {
    env: Record<string, any>
  }
}

export function zodConfig<T>(schema: z.ZodType<T>) {
  return class {
    constructor() {
      // biome-ignore lint/correctness/noConstructorReturn: returns the value to avoid nesting
      return schema.parse(import.meta.env) as any
    }
  } as unknown as { new (): T }
}
