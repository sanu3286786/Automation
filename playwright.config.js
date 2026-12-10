//@ts-checks
import { chromium, defineConfig, device } from '@playwright/test'; 
import { worker } from 'node:cluster';
import { trace } from 'node:console';

const config = ({
  testDir: './tests',
  // workers:20,  // test will execute on 20 workers
  timeout: 100*1000,
  expect:{
    timeout: 5000,  
  },
  reporter:'html',
/*reporter: [
    ['line'],
    ['allure-playwright']
  ],
*/
  use:
  {
    browserName:'chromium',
    headless: false,
    screenshot: 'on',//only-on-failure
    trace:'on', // trace for all test 
    //trace:'retain-on-failure', // trace only for failed test 
  },
   
});
module.exports=config;


