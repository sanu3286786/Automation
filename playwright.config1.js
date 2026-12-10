//@ts-checks
import { chromium, defineConfig, devices } from '@playwright/test'; 
import { trace } from 'node:console';
import { permission } from 'node:process';

const config = ({
  testDir: './tests',
  retries: 2,// collect failed test & run one more time
  timeout: 100*1000,
  expect:{
    timeout: 5000,  
  },
  reporter:'html',
  projects: [
    {
    name:'safari',
    use:
      {
       browserName:'webkit',
       headless: false,
       screenshot: 'on',//only-on-failure
       trace:'on', // trace for all test 
    //trace:'retain-on-failure', // trace only for failed test 
    //...devices['iPhone 11'],
      },
  },
  {
    name:'chrome',
    use:
      {
       browserName:'chromium',
       headless: false,
       vido:'retain-on-failure',
       screenshot: 'on',//only-on-failure
       trace:'on', // trace for all test 
      //trace:'retain-on-failure', // trace only for failed test 
       viewport:{width:600,height:1000},
       ignoreHttpsErrors:true, // accept(ignore) ssl certificate
       permission:['geolocation'] // allow location

      },
  }
  ]
   
});
module.exports=config;


