import z from 'zod'
import { zodConfig } from '../config'

export class RabbitConfig extends zodConfig(
  z.object({
    RABBITMQ_URL: z.url(),
  }),
) {}
