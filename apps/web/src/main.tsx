import './global.css'

import { QueryClientProvider } from '@tanstack/react-query'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ErrorBoundary } from 'react-error-boundary'

import { client } from '~/api/client.gen'
import { queryClient } from '~/query-client'
import { AppRouter } from '~/routes'

client.setConfig({
  baseUrl: document.querySelector('meta[name=API_ENDPOINT]')!.getAttribute('content')!,
})

// biome-ignore lint/style/noNonNullAssertion: #root is provided in index.html
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary fallback={'error'}>
      <QueryClientProvider client={queryClient}>
        <AppRouter />
      </QueryClientProvider>
    </ErrorBoundary>
  </StrictMode>,
)
