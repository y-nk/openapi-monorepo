import { zodConfig } from '@acme/services'
import z from 'zod'

export class MailerConfig extends zodConfig(
  z.object({
    SENDGRID_URL: z.url(),
  }),
) {}
