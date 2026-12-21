import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    // Resolve the "@/*" alias from tsconfig.json.
    tsconfigPaths: true,
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/test/**/*.test.{ts,tsx}"],
    coverage: {
      // Measure the components only: the app's and the @devhorizon/ui package's.
      include: ["src/components/**/*.{ts,tsx}", "packages/src/**/*.{ts,tsx}"],
    },
  },
});
