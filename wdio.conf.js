export const config = {
    // Runner that will execute the tests locally.
    runner: 'local',

    // Specify test files to run.
    specs: [
        './test/specs/**/*.js'
    ],

    // Limit the number of parallel browser sessions.
    maxInstances: 2,

    // Use the DevTools automation protocol for Chromium browsers.
    automationProtocol: 'devtools',

    // Browser capabilities for the test session.
    capabilities: [
        {
            browserName: 'chrome',
            maxInstances: 2,
            'goog:chromeOptions': {
                args: ['--start-maximized']
            }
        },
        {
            browserName: 'MicrosoftEdge',
            maxInstances: 2,
            'ms:edgeOptions': {
                args: ['--start-maximized']
            }
        }
    ],

    // Logging verbosity: trace | debug | info | warn | error | silent.
    logLevel: 'info',

    // Number of test failures to tolerate before aborting.
    bail: 0,

    // Base URL for relative navigation commands (browser.url('/')).
  //  baseUrl: 'https://example.com',

    // Default timeout for waitFor* commands.
    waitforTimeout: 10000,

    // Session request timeout in milliseconds.
    connectionRetryTimeout: 120000,

    // Retry failed requests this many times.
    connectionRetryCount: 3,

    // Basic retry behavior for failing specs.
    specFileRetries: 1,
    specFileRetriesDelay: 0,

    // Services used by WebdriverIO.
    services: ['devtools'],

    // Test framework to use.
    framework: 'mocha',

    // Reporter configuration.
    


    reporters: [
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: false,
            disableWebdriverScreenshotsReporting: false,
            disableMochaHooks: false,
        }]
    ],

    /**
     * =====
     * Hooks
     * =====
     * WebdriverIO provides several hooks you can use to interfere with the test process.
     * Uncomment and customize the ones you need.
     */
    // onPrepare: function (config, capabilities) {
    // },
    // beforeSession: function (config, capabilities, specs) {
    // },
    // before: function (capabilities, specs) {
    // },
    // beforeSuite: function (suite) {
    // },
    // beforeTest: function (test, context) {
    // },
    // beforeCommand: function (commandName, args) {
    // },
    // beforeHook: function (test, context) {
    // },
    // afterHook: function (test, context, { error, result, duration, passed, retries }) {
    // },
    // afterCommand: function (commandName, args, result, error) {
    // },
    // afterSuite: function (suite) {
    // },
    // after: function (result, capabilities, specs) {
    // },
    // afterSession: function (config, capabilities, specs) {
    // },
    onComplete: async function(exitCode, config, capabilities, results) {
        const { default: allure } = await import('allure-commandline');
        const timestamp = new Date()
  .toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata'
  })
  .replace(/[/:, ]/g, '-')

        const reportFolder = `reports/allure-${timestamp}`

        const generation = allure([
          'generate',
          'allure-results',
          '--clean',
          '-o',
          reportFolder
        ])

        return new Promise((resolve, reject) => {
      generation.on('exit', (exitCode) => {
        if (exitCode !== 0) {
          return reject(new Error('Allure report generation failed'))
        }
        console.log(`Report stored in: ${reportFolder}`)
        resolve()
      })
    })
     },
    // onReload: function(oldSessionId, newSessionId) {
    // },

    // Options passed to the Mocha framework.
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000,
        retries: 1
    },

    // Capture a screenshot when a test fails and attach it to Allure.
    afterTest: async function(test, context, { error, result, duration, passed, retries }) {
        if (!passed) {
            await browser.takeScreenshot();
        }
    }
};
