const { defineConfig } = require("cypress");
const environment = require("./config/environment");

module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    charts: true,
    reportPageTitle: 'Cypress Test Report',
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false
  },
  e2e: {
    baseUrl: environment.baseUrl,
    viewportWidth: environment.settings.viewportWidth,
    viewportHeight: environment.settings.viewportHeight,
    defaultCommandTimeout: environment.settings.timeout,
    video: true,
    screenshotOnRunFailure: true,
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on)
    },
  },
});