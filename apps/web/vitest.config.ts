import { defineConfig } from "vitest/config"
import react from "@vitejs/plugin-react"
import path from "path"

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@app/ui": path.resolve(__dirname, "../../packages/ui/src"),
      "@app/types": path.resolve(__dirname, "../../packages/types/src"),
      "@app/validation": path.resolve(__dirname, "../../packages/validation/src"),
    },
  },
})