const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  workers: 1,
  timeout: 60000,
  expect: { timeout: 15000 },
  reporter: "list",
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL || "http://localhost:3000",
    viewport: { width: 1440, height: 1100 },
    reducedMotion: "reduce",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
    launchOptions: {
      ...(process.platform === "win32"
        ? {
            executablePath:
              process.env.PLAYWRIGHT_CHROME_PATH ||
              "C:/Program Files/Google/Chrome/Application/chrome.exe",
          }
        : {}),
      args: [
        "--enable-unsafe-swiftshader",
        "--use-angle=swiftshader",
        "--use-gl=angle",
      ],
    },
  },
});
