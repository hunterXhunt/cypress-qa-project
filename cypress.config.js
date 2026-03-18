const { defineConfig } = require('cypress')

module.exports = defineConfig({
  // ── Reporting ─────────────────────────────────────────────────────────
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    reportDir: 'cypress/reports/json',
    charts: true,
    reportPageTitle: 'QA Report — Saucedemo',
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
    overwrite: false,
    html: false,
    json: true,
  },

  // ── E2E config ────────────────────────────────────────────────────────
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    viewportWidth: 1280,
    viewportHeight: 720,
    defaultCommandTimeout: 8000,
    requestTimeout: 10000,
    responseTimeout: 10000,
    video: true,
    videosFolder: 'cypress/videos',
    screenshotsFolder: 'cypress/screenshots',
    screenshotOnRunFailure: true,
    retries: {
      runMode: 2,      // retry 2x en CI
      openMode: 0,
    },
    env: {
      VALID_USER: 'standard_user',
      VALID_PASSWORD: 'secret_sauce',
      LOCKED_USER: 'locked_out_user',
      PERF_USER: 'performance_glitch_user',
      API_BASE: 'https://reqres.in/api',
    },
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on)
      return config
    },
  },
})
