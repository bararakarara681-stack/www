import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3110";

export default defineConfig({
  testDir: "./tests",
  workers: 2,
  use: {
    baseURL,
    browserName: "chromium",
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
    reducedMotion: "reduce",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "Desktop", use: { viewport: { width: 1440, height: 900 } } },
    { name: "Mobile", use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
  webServer: {
    command: "npm run start -- -p 3110 -H 127.0.0.1",
    url: baseURL,
  },
});
