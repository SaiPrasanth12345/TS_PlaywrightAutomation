module.exports = {
    // 1. for default profile run with : npx cucumber-js 
    default: {
        paths: ['features/**/*.feature'],  // feature files paths
        requireModule: ['tsx/cjs'],        // Node.js to understand .ts files
        require: ['features/**/*.ts'],     // Step definitions path
        tags: '@positive or @negative',       // you can add any tags like '@smoke' or '@smoke or @reg' or '@smoke and @reg'
        parallel: 1,    // For parallel run , 0 -> no parallel run, 2 - runs 2 parallel runs.  
        format: ['progress-bar', 'html: reports/cucumber-report.html',
            'json: reports/cucumber-reports.json']  // reports
    },

    // 2. for regression profile, run with : npx cucumber-js -p regression
    regression: {
        paths: ['features/**/*.feature'],
        requireModule: ['tsx/cjs'],
        require: ['features/**/*.ts', 'features/stepDefinitions/**/*.ts'],
        tags: '@positive or @negative',
        parallel: 2,
        format: ['progress-bar', 'html: reports/cucumber-report.html', 'json: reports/cucumber-reports.json'],
        retry : 1,                   // retires failed scenario once
        retryTagFilter: '',         //  retries scenarios only with particular tags e.g. @flaky
        failFast: false,             // if true, then stops execution after firt failure
        dryRun: false,              // check if all gherkin stes are implemented in step defs
        strict: true,               // Fails test run if any undefined or pending steps

        // we can also pass custom data, which we can use in hooks/ step files , using this.parameter
        worldParameters: {
            baseURL : 'https://rahulshettyacademy.com/client/#/auth/login',
            username : 'abad@gmail.com',
            headless: false
        }


    }
};