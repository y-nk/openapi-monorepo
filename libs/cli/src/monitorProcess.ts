import { spawn } from 'node:child_process'

export function monitorProcess({
  command: _command,
  onStdOut,
}: {
  command: string
  onStdOut: (lines: string[]) => void
}) {
  const [command, ...args] = _command.split(' ')

  if (!command?.length) {
    throw new Error('command is undefined')
  }

  const child = spawn(command, args, { stdio: 'pipe' })

  const streams = [child.stdout, child.stderr]

  streams.forEach(stream => {
    stream.on('data', (data: Buffer) => {
      onStdOut(
        data
          .toString()
          .split('\n')
          .map(line => line.trim())
          .filter(Boolean),
      )
    })
  })

  child.once('exit', code => {
    if (code !== 0 && code !== null) {
      onStdOut([`\`${command} ${args.join('')}\` has crashed.`])
      process.exit(1)
    }
  })

  return child
}
