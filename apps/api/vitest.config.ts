import { defineConfig } from "vitest/config"
import path from "path"

export default defineConfig({
  test: {
    environment: "node",
    setupFiles: ["./src/test/setup.ts"],
  },
  resolve: {
    alias: {
      "@app/db": path.resolve(__dirname, "../../packages/db/src"),
      "@app/types": path.resolve(__dirname, "../../packages/types/src"),
      "@app/validation": path.resolve(__dirname, "../../packages/validation/src"),
    },
  },
})