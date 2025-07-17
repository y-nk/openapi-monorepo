import { render } from '@react-email/render'
import Component from './Component'

export async function testEmail({ name }: { name: string }) {
  return {
    from: 'no-reply@acme.com',
    subject: `hello ${name}!`,
    html: await render(Component({ name })),
    text: await render(Component({ name }), { plainText: true }),
  }
}
