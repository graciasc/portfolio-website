import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4173";

export default defineConfig({
  testDir: "./tests",
  use: { baseURL, trace: "retain-on-failure" },
  webServer: {
    command: "pnpm start",
    url: `${baseURL}/healthz`,
    env: { HOST: "127.0.0.1", PORT: "4173", NODE_ENV: "production" },
    reuseExistingServer: !process.env.CI,
  },
});
