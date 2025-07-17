import { Html } from '@react-email/components'

const previewProps = {
  name: 'john doe',
}

export default function TestEmail(props = previewProps) {
  return <Html> hello ${props.name}!</Html>
}
