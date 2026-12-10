const base = require('@playwright/test');

exports.custometest = base.test.extend({
    testDataForLogin: 
        
            { email: "abcshama1@samsung.com", password: "Samsung@1234" },
   
});
