import { Box, render, Static, Text } from 'ink'
import React from 'react'
import { randomColor } from './colors'
import { monitorProcess } from './monitorProcess'
import { useMount } from './useMount'

type Chunk = {
  name: string
  color: string
  lines: string[]
}

// building config from argv. format is name="command" -> { name: command }
const config: Record<string, string> = Object.fromEntries(
  process.argv.slice(2).map(arg => {
    const [name, ...command] = arg.split('=')
    return [name, command.join('=')]
  }),
)

function Dev() {
  const [chunks, setChunks] = React.useState<Chunk[]>([])

  useMount(() => {
    const children = Object.entries(config).map(([scope, command]) => {
      const [name = scope, color = randomColor()] = scope.split('.', 2)

      const child = monitorProcess({
        command,
        onStdOut(lines) {
          setChunks(prev => [...prev, { name, color, lines: lines }])
        },
      })

      return child
    })

    return () => {
      children.forEach(child => child.kill())
    }
  })

  return (
    <Static items={chunks}>
      {(chunk, index) => (
        <Box flexDirection="column" key={`${chunk.name}#${index}`}>
          {chunk.lines.map((line, index) => (
            <Box key={`${line.slice(0, 8)}#${index}`} flexDirection="row">
              <Text>
                <Text>{new Date().toTimeString().split(' ').at(0)}</Text>
                <Text> | </Text>
                <Text color={chunk.color}>{chunk.name.padStart(8)}</Text>
                <Text> | </Text>
                <Text>{line}</Text>
              </Text>
            </Box>
          ))}
        </Box>
      )}
    </Static>
  )
}

process.on('SIGINT', () => {
  process.exit(130)
})

process.on('SIGTERM', () => {
  process.exit(143)
})

render(<Dev />)
