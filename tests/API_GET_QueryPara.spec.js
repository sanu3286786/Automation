import {test,expect,request} from "@playwright/test";
const baseUrl="https://stg-participation-api.my-samsung.com/api/v2/cas/logisticpartner/GetLogisticAddressList";
const credential= Buffer.from(`${"SegGbM9v3GH"}:${"A2%23%24Spcvz4%25%23NCpSeg9le39g"}`).toString('base64');
const auth = `Basic ${credential}`;
const credential1= Buffer.from(`${"egGbM9"}:${"A2%23%24Spcvz4%25%23NCpSeg9le39g"}`).toString('base64');
const invalidAuth = `Basic ${credential1}`;

test('Verify No Auth',async()=>
{
    const apiContext= await request.newContext();
    const getResponse=await apiContext.get(baseUrl);
    const getJson=await getResponse.json();
    console.log(getResponse.ok(),getResponse.status(),getResponse.statusText(),getJson.message)
    expect(getResponse.ok(),getResponse.status(),getResponse.statusText(),getJson.message).toEqual(false,401,'Unauthorized',"Unauthorized. Msg=unknown, authType=PromotoolAuthentication but no Authorization header" );
}
);
test('Verify Basic Auth invalid credential',async()=>
{
    const apiContext= await request.newContext();
    const getResponse=await apiContext.get(baseUrl,
        {
            headers:{
                'Authorization':invalidAuth}
        }
    );
    const getJson=await getResponse.json();
    console.log(getResponse.ok(),getResponse.status(),getResponse.statusText(),getJson.message)
    expect(getResponse.ok(),getResponse.status(),getResponse.statusText(),getJson.message).toEqual(false,401,'Unauthorized',"Unauthorized. Msg=Basic permission required: ParticipationService.CasLogisticPartner.GetParticipantsInStatusOkForRedemption, authType=Basic");
}
);


test('Verify When there are no Query parameter',async()=>
{
    const apiContext= await request.newContext();
    const getResponse=await apiContext.get(baseUrl,
        {
            headers: {
         'Authorization': auth}
        })
        const getJson=await getResponse.json();
        console.log(getResponse.ok(),getResponse.status(),getResponse.statusText(),getJson)
        expect(getResponse.ok(),getResponse.status(),getResponse.statusText(),getJson).toEqual(true, 200, "OK", []);
}
);
test('Verify When only Promotion id is there as qPara',async()=>
{
    const apiContext= await request.newContext();
    const getResponse=await apiContext.get(baseUrl,
        {
            headers: {
            'Authorization': auth},
            params:{
                'promotionId':14515
            }

        })
        const getJson=await getResponse.json();
        console.log(getResponse.ok(),getResponse.status(),getResponse.statusText(),getJson)
        expect(getResponse.ok(),getResponse.status(),getResponse.statusText(),getJson).toEqual(true, 200, "OK", []);
}
);
test('Verify When only Promotion id & SR id as qPara',async()=>
{
    const apiContext= await request.newContext();
    const getResponse=await apiContext.get(baseUrl,
        {
            headers: {
            'Authorization': auth},
            params:{
                'promotionId':14515,
                'srNumber':734465
            }

        })
        const getJson=await getResponse.json();
        console.log(getResponse.ok(),getResponse.status(),getResponse.statusText(),getJson)
        expect(getResponse.ok(),getResponse.status(),getResponse.statusText(),getJson).toEqual(true, 200, "OK", []);
}
);
test('Verify When only Promotion id & SR id & Status as qPara',async()=>
{
    const apiContext= await request.newContext();
    const getResponse=await apiContext.get(baseUrl,
        {
            headers: {
            'Authorization': auth},
            params:{
                'promotionId':14515,
                'srNumber':734465,
                'status'  :'P15'
            }

        })
        const getJson=await getResponse.json();
        console.log(getResponse.ok(),getResponse.status(),getResponse.statusText(),getJson[0].promotionId)
        expect(getResponse.ok(),getResponse.status(),getResponse.statusText(),getJson[0].promotionId).toEqual(true, 200, "OK", 14515);
}
);
test('Verify When user have no permission pass all qPara',async()=>
{
    const apiContext= await request.newContext();
    const getResponse=await apiContext.get(baseUrl,
        {
            headers: {
            'Authorization': auth},
            params:{
                'promotionId':16657,
                'srNumber':739624,
                'status'  :'P16'
            }

        })
        const getJson=await getResponse.json();
        console.log(getResponse.ok(),getResponse.status(),getResponse.statusText(),getJson)
       expect(getResponse.ok(),getResponse.status(),getResponse.statusText(),getJson).toEqual(true, 200, "OK", []);
}
);
