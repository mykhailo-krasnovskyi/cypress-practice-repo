const { defineConfig } = require("cypress");

module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter',
  e2e: {
    viewportWidth: 1000,
    viewportHeight: 1000,
    video: true,
    screenshotOnRunFailure: true,
    baseUrl: 'https://guest:welcome2qauto@qauto.forstudy.space'
  },
  setupNodeEvents(on, config) {
    require('cypress-mochawesome-reporter/plugin')(on);
  },
});
