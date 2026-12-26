const { defineConfig } = require("cypress");
const environment = require("./config/environment");

module.exports = defineConfig({
  e2e: {
    baseUrl: environment.baseUrl,
    viewportWidth: environment.settings.viewportWidth,
    viewportHeight: environment.settings.viewportHeight,
    defaultCommandTimeout: environment.settings.timeout,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});