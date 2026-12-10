import{test,request,expect} from "@playwright/test";
const credentials = Buffer.from(`${"jdn82psopz"}:${"8dn39djzhbpl2098vmzasw23n40fgw"}`).toString('base64');
const authHeaderValue = `Basic ${credentials}`;

test("Test 1:Verify GET when user have Permission and authorization ",async({})=>
{
    const promotionId=[15129,12776,16691,16688,15115,14381,16688,16483];
    const apiContext= await request.newContext()
    for(let pid of promotionId)
    {
        const start=performance.now()
    const getResponse=await apiContext.get(`https://stg-promotion-api.my-samsung.com/api/fulfilment/v2/Promotions/${pid}`,
        {
         headers: {
         'Authorization': authHeaderValue}
        })
        const responseTime=(performance.now()-start).toFixed(2);
        const json=await getResponse.json();
    console.log([getResponse.ok(),getResponse.status(),getResponse.statusText(),responseTime,json.id]);
    expect([getResponse.ok(),getResponse.status(),getResponse.statusText(),json.id]).toEqual([true,200,"OK",pid]);
    }
}
);
test("Test 2:Verify GET when user Not have Permission and authorization ",async({})=>
{
    const promotionId=[16678,13055,16695,16648,16658,16660,16695,16690,13526];
    const apiContext= await request.newContext()
    for(let pid of promotionId)
    {
        const start = performance.now();
    const getResponse=await apiContext.get(`https://stg-promotion-api.my-samsung.com/api/fulfilment/v2/Promotions/${pid}`,
        {
         headers: {
         'Authorization': authHeaderValue}
        })
        const responseTime = (performance.now() - start).toFixed(2);
        const json=await getResponse.json();
        
        
    console.log([getResponse.ok(),getResponse.status(),getResponse.statusText(),responseTime,pid]);
    expect([getResponse.ok(),getResponse.status(),getResponse.statusText(),responseTime<3000,json.message]).toEqual([false,403,"Forbidden",true,"Request cannot be processed. Please check your user account is a fulfilment account whose agency is included in the assigned fulfilment section of the promotion in promotool."]);
    }
}
);
test("Test 3:Verify When Invalid promotion id Promotion  ",async({})=>
{
    const id=["1()","A12","12$","9999999","123#","1234568","12","17893"];
    const apiContext= await request.newContext()
    for(let pid of id)
    {
        const start=performance.now()
    const getResponse=await apiContext.get(`https://stg-promotion-api.my-samsung.com/api/fulfilment/v2/Promotions/${pid}`,
        {
         headers: {
         'Authorization': authHeaderValue}
        })
        const responseTime=(performance.now()-start).toFixed(2);
        //const json=await getResponse.json();
    console.log([getResponse.ok(),getResponse.status(),getResponse.statusText(),responseTime,pid]);
   expect([getResponse.ok(),getResponse.status(),getResponse.statusText(),responseTime<6000]).toEqual([false,400,"Bad Request",true]);
    }
}
);
test("Test 4:Verify When Invalid resource ",async({})=>
{
    const apiContext= await request.newContext()
    const urls=["https://stg-promotion-api.my-samsung.com/api/fulfilment/Promotions/12776","https://stg-promotion-api.my-samsung.com/api/fulfilment/v2/12776",
     "https://stg-promotion-api.my-samsung.com/api/f/v2/Promotions/12776","https://stg-promotion-api.my-samsung.com/ai/fulfilment/v2/Promotions/12776",
     "https://stg-promotion-api.my-samsung.com/api/fulfilment/v1/Promotions/12776"]
    for(let url of urls )
    {
        const start=performance.now()
    const getResponse=await apiContext.get(url,
        {
         headers: {
         'Authorization': authHeaderValue}
        })
        const responseTime=(performance.now()-start).toFixed(2);
       // const json=await getResponse.json();
    console.log([getResponse.ok(),getResponse.status(),getResponse.statusText(),responseTime]);
   expect([getResponse.ok(),getResponse.status(),getResponse.statusText(),responseTime<3000]).toEqual([false,404,"Not Found",true]);
    }
}
);

