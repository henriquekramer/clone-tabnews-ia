import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    // Sobe o build de produção (`next start`) uma única vez antes de todos os
    // testes e o desliga ao final, mesmo se algum teste falhar.
    globalSetup: ["./tests/global-setup.mjs"],
  },
});
