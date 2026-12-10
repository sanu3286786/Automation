import { test, expect, request } from "@playwright/test"
import { ApiUtils } from "../utils/ApiUtils";
const loginPayload = { userEmail: "abcd123456@nitdelhi.ac.in", userPassword: "Samsung@1234" };
const orderPayload = { orders: [{ country: "Pakistan", productOrderedId: "6960eac0c941646b7a8b3e68" }] };
let response;
const body = JSON.stringify({ data: [], message: "No Orders" });
test.beforeAll('Loging and creating order using API Testing for Extracting token', async () => {
    const apiContext = await request.newContext();
    const apiUtils = new ApiUtils(apiContext, loginPayload);
    response = await apiUtils.createOrder(orderPayload);

});
test("Intercepting Response", async ({ page }) => {
    await page.addInitScript(value => { window.localStorage.setItem('token', value) }, response.token);
    await page.goto("https://rahulshettyacademy.com/client");
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*", // Marked * to hanlde all user
        async route => {
            const response = await page.request.fetch(route.request());
            //let body=JSON.stringify(fakeResponse);
            route.fulfill({ response, body })
        }
    );

    await page.locator('button[routerlink*=orders]').click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")
    console.log(await page.locator(".mt-4").textContent())

}
)
test('Intercepting Request', async ({ page }) => {
    await page.addInitScript(value => { window.localStorage.setItem('token', value) }, response.token);
    await page.goto("https://rahulshettyacademy.com/client");
    await page.pause()
    await page.locator(".card-body b").first().waitFor();
    await page.locator("button[routerlink*='myorder']").click();
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({ url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=69f04ca8f86ba51a658d986A" })); //A=5 for correct
    page.locator("button:has-text('View')").first().click();
    const text = await page.locator("p.blink_me").textContent();
    console.log(text);
    expect(text).toBe("You are not authorize to view this order");
});
test('blocking any url API call', async ({ page }) => {
    await page.addInitScript(value => { window.localStorage.setItem('token', value) }, response.token);
    //page.route('**/*.{jpg,png,jpeg}', route => route.abort()); // css may impact test
    //page.on('request',request=>console.log(request.url()));
    page.on('response',response=>console.log(response.url(),response.status()))
    await page.pause();
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator(".card-body b").first().waitFor();
    await page.locator("button[routerlink*='myorder']").click();
    await page.locator("button:has-text('View')").first().click();
})




