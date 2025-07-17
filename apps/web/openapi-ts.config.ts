import apiSpec from '@acme/api'
import { defineConfig } from '@hey-api/openapi-ts'

export default defineConfig({
  experimentalParser: true,
  input: apiSpec,
  output: {
    path: './src/api',
  },
  plugins: [
    {
      name: '@hey-api/sdk',
      transformer: true,
      validator: true,
    },
    {
      name: '@hey-api/transformers',
      dates: true,
    },
    {
      name: '@hey-api/typescript',
      enums: 'typescript',
    },
    {
      name: '@tanstack/react-query',
    },
    {
      name: 'zod',
      comments: true,
      definitions: true,
      exportFromIndex: true,
      metadata: true,
      responses: false,
    },
  ],
})
