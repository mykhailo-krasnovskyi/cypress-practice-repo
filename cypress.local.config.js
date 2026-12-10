const { defineConfig } = require("cypress");

module.exports = defineConfig({
    e2e: {
        viewportWidth: 300,
        viewportHeight: 300,
        video: true,
        screenshotOnRunFailure: true
    },
});
