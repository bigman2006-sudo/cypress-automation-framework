const { defineConfig } = require("cypress");
const fs = require("fs");
const path = require("path");
const environment = require("./config/environment");
const { plugin } = require('@cypress/grep/plugin');

module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    charts: true,
    reportPageTitle: 'Cypress Test Report',
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false
  },
  retries: {
    runMode: 2,
    openMode: 0
  },
  e2e: {
    baseUrl: environment.baseUrl,
    viewportWidth: environment.settings.viewportWidth,
    viewportHeight: environment.settings.viewportHeight,
    defaultCommandTimeout: environment.settings.timeout,
    video: true,
    screenshotOnRunFailure: true,
    expose: {
      grepFilterSpecs: true,
      grepOmitFiltered: true
    },
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);
      plugin(config);

      on('after:run', (results) => {
        if (!results || !results.runs) return;

        const flakyTests = [];

        results.runs.forEach((run) => {
          run.tests.forEach((test) => {
            if (test.attempts && test.attempts.length > 1) {
              flakyTests.push({
                spec: run.spec.relative,
                title: test.title.join(' > '),
                finalState: test.state,
                attempts: test.attempts.length,
                flaky: test.state === 'passed'
              });
            }
          });
        });

        const reportDir = path.join(__dirname, 'cypress', 'reports');
        fs.mkdirSync(reportDir, { recursive: true });
        fs.writeFileSync(
          path.join(reportDir, 'flaky-tests.json'),
          JSON.stringify({
            generatedAt: new Date().toISOString(),
            totalFlaky: flakyTests.filter(t => t.flaky).length,
            tests: flakyTests
          }, null, 2)
        );

        console.log(`Flaky tests recorded: ${flakyTests.filter(t => t.flaky).length}`);
      });

      return config;
    },
  },
});