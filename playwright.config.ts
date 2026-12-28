import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  timeout: 35000,
  use: {
    actionTimeout: 5500,
    baseURL: "http://127.0.0.1:4175",
    viewport: { width: 390, height: 844 },
    screenshot: "only-on-failure",
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: {
    command:
      "npm run build && npm run preview -- --host 127.0.0.1 --port 4175 --strictPort --bypass-lock",
    url: "http://127.0.0.1:4175",
  },
});
