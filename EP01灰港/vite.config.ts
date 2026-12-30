import { defineConfig } from 'vite'

const { CODESPACE_NAME, GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN } = process.env
const previewHost = CODESPACE_NAME && GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN
  ? CODESPACE_NAME + '-5173.' + GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN
  : null

export default defineConfig({
  base: './',
  server: previewHost ? { port: 5173, strictPort: true, allowedHosts: [previewHost] } : {},
})
