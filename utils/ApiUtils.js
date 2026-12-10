class ApiUtils
{

    constructor(apiContext,loginPayload)
    {
        this.apiContext=apiContext;
        this.loginPayload=loginPayload;
       
    }
 async getToken()
 {
    
       const loginAPI="https://rahulshettyacademy.com/api/ecom/auth/login";
       const logiResponse=await this.apiContext.post(loginAPI,{data:this.loginPayload});
       const jsonRes=await logiResponse.json();
       const tkn=jsonRes.token;
       return tkn;
 }   
 async createOrder(orderPayload)
 {
    const orderAPI="https://rahulshettyacademy.com/api/ecom/order/create-order";
    let respose={};
    respose.token=await this.getToken()
    const orderResponse=await this.apiContext.post(orderAPI,
    {
    data:orderPayload,
    headers:{
         'authorization':respose.token,
         'Content-Type' :'application/json'
        }
    });
    const orderResponseJson=await orderResponse.json();
    const orderId=orderResponseJson.orders[0];
    respose.orderId=orderId;
    console.log("below is response data");
    
    console.log(respose.orderId)
    console.log(respose.token)
    return respose;
 }
}
module.exports={ApiUtils};

