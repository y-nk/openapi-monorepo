import { Injectable } from '@nestjs/common'
import { createTransport, type Transporter } from 'nodemailer'

import type { MailerConfig } from './config'
import * as EMAILS from './emails'

type Emails = typeof EMAILS

@Injectable()
export class Mailer {
  private transport: Transporter

  constructor({ SENDGRID_URL }: MailerConfig) {
    this.transport = createTransport({ url: SENDGRID_URL })
  }

  async send<T extends keyof Emails>(type: T, to: string, payload: Parameters<Emails[T]>[0]) {
    const email = await EMAILS[type](payload)

    await new Promise((resolve, reject) => {
      this.transport.sendMail({ to, ...email }, (err, info) => {
        err ? reject(err) : resolve(info)
      })
    })
  }
}
