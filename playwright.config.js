const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  workers: 1,
  reporter: "list",
  timeout: 30000,
  use: {
    browserName: process.env.PW_BROWSER || "chromium",
    headless: true,
    viewport: { width: 1280, height: 800 }
  }
});
