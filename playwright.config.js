// @ts-check
import { defineConfig, devices } from '@playwright/test';
/**
 * @see https://playwright.dev/docs/test-configuration
 */

export default defineConfig
(
  {
  testDir: './tests',
  timeout: 40000,
  //retries: 10, this will run the test multiple times and will mark it as flaky if it passes on a retry and not the first run
  //workers: 1, this limits the workers that run the test files parallel
  expect: {
    timeout: 5000
  },
  reporter: 'html',
  use: {
      browserName: 'chromium',
      headless: false,
      screenshot: "on",
      trace: "on",
      testIdAttribute: 'data-test'
    },
  }
);

//here we can inialize projects and within projects we can define how we can use different browsers like firefox or safari, the use tag here 
// is one we can add many
/*
like the following

projects:
[
  {
    name: "chrome",
    use: 
    {
      browserName: 'chromium',
      headless: false,
      screenshot: "on",
      trace: "on"
    }
  },
  {
    name: "firefox",
    use: 
    {
      browserName: 'firefox',
      headless: true,
      screenshot: "on",
      trace: "on"
      video: "retain-on-failure" this will keep video record of the test that fail only
      viewport: {width:720,height:720} this can change the size of the winow we're testing in
      ...devices['iphone 11'] this will open the window in iphone 11 screen and the three dots are mandatory
      ignorHttpsErrors: true this will ignore the lack of ssl security on a site and go to it
      permissions: ['geolocation'] if there's a pop up stating the browser needs location this will allow that
    }
  }
]
now if we don't specify which one we want the test would run two times in both the cases
*/