import { defineConfig } from 'vite'
import { VitePluginNode } from 'vite-plugin-node'

export default defineConfig({
  server: {
    port: 3000,
  },
  build: {
    rollupOptions: {
      output: {
        preserveModules: true,
        preserveModulesRoot: 'src',
      },
    },
  },
  // See: https://github.com/vitejs/vite/pull/9880#issuecomment-3082449026
  envPrefix: 'QWERTYUIOPASDFGHJKLZXCVBNM'.split(''),
  plugins: [
    ...VitePluginNode({
      adapter: 'nest',
      appPath: './src/main.ts',
      exportName: 'app',
      initAppOnBoot: true,
      outputFormat: 'es',
      reloadAppOnFileChange: true,
      tsCompiler: 'swc',
    }),
  ],
})
