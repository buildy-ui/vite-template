import { fileURLToPath, URL } from "node:url"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    host: "0.0.0.0",
    port: 3000,
    allowedHosts: true,
    // Buildy reverse-proxies preview on :80 as {projectId}.preview.localhost
    hmr: { clientPort: 80 },
  },
  preview: {
    host: "0.0.0.0",
    port: 3000,
  },
})
