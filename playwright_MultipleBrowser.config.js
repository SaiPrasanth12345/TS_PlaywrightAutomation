
// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';


export default defineConfig({
  testDir: './tests',
  workers: 3,                      // Number of parallel instances to run
  timeout: 60000,
  reporter: 'html',
  retries: 1,                      // Number of times to retry the same TC on failure
  expect: {
    timeout: 5000,
  },

  projects: [
    {
      name: "Chromium",
      use: {
        browserName: 'chromium',
        headless: false,
        ignoreHTTPSErrors: true,        //to accept the SSL error screen for HTTP websites
       
        
        // permissions -  To allow popups , which appears sometim on browser
        permissions: ['geolocation'],   //  e.g. geolocation - location access, 'microphone', 'camera','notifications' etc.. also we can use
        
        //Screen - related
        yviewport: {width:720, height:720},  // Viewport is screen size, i have provided 720*720 screen
        //...devices ['Galaxy Tab S9'],     // similar to viewport, but baased upon mobile, it auto configures size

        //Screenshots/ videos & Logs
        screenshot: 'on',   // off, on, retain-on-failure, only-on-failure
        video : 'retain-on-failure', // off, on, retain-on-failure, on-first-retry
        trace: 'on',        // traces means logs  - we get a .zip file extension generated

        
      }
    },
    {
      name : "Chromium1",
      use: {
        //browserName: 'Safari',
        browserName: 'chromium',
        ignoreHTTPSErrors: true, 
        permissions: ['geolocation', 'microphone'], 
        headless: true,
        viewport: {width:720, height:720},
        //...devices ['Galaxy Tab S9'],  
        screenshot: 'only-on-failure',   // off, on, retain-on-failure, only-on-failure
        trace: 'on',
        video : 'retain-on-failure',
      }
    }
  ]

});


