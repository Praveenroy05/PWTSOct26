// API - Application Programming Interface

// Frontend - JS/TS/Angular/React/Vue
// Backend  - Java/Python/Php/GO
// Database - Sql/ Mysql/MongoDB/PostgreS

// API - Independent of any PL

// HTTP Methods:

// GET - Fetch the data from DB/Server
// POST - Create a new record - requires to provide Input
// PUT - Update the record or create a new record
// DELETE - Delete the data from DB/Server
// PATCH - Minor update in the data


// 1. Request Format

/*

URL: https://rahulshettyacademy.com/api/ecom/auth/login

BaseURL : https://rahulshettyacademy.com
endPoint : /api/ecom/auth/login

HTTP Method - POST
Payload/body - {userEmail: "testnHNK@gmail.com", userPassword: "Testing@1234"}

header - metadata - Any additional info

Contype-type: application/json

*/


// 2. Response Format

/*

Status = 200

response = 

{
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OGY5YjM0YmY2NjlkNmNiMGEyNjFmOWQiLCJ1c2VyRW1haWwiOiJ0ZXN0bkhOS0BnbWFpbC5jb20iLCJ1c2VyTW9iaWxlIjo5OTIzNDU2NzgxLCJ1c2VyUm9sZSI6ImN1c3RvbWVyIiwiaWF0IjoxNzk4NTk3MDU2LCJleHAiOjE4MzAxNTQ2NTZ9.4ZOE20XglumL-6vdcFgGGAXuaDw8zQ1pGOW8jOjv3Uw",
    "userId": "68f9b34bf669d6cb0a261f9d",
    "message": "Login Successfully"
}

*/

import{test, expect} from '@playwright/test'

// page
// browser
// context
// request - API testing

const URL = "https://rahulshettyacademy.com/api/ecom/auth/login"
const loginPayload = {userEmail: "testnHNK@gmail.com", userPassword: "Testing@1234"}

const orderURL = "https://rahulshettyacademy.com/api/ecom/order/create-order"
const orderPayload = {orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]}


let token:string
test.beforeAll("Login into application", async ({request})=>{

    const response = await request.post(URL,
        {
            data: loginPayload,
            headers:{
                "Content-type": "application/json"
            }
        }
    )

    const responseJson = await response.json()
    token = await responseJson.token

    console.log(responseJson)

    await expect(response.status()).toBe(200)

    // Response should have Property as token
    // Response should have property as userId
    // Response should have property "token" in the form of string

    expect(responseJson).toHaveProperty("token")
    expect(responseJson).toHaveProperty("userId")
    expect(typeof responseJson.token).toBe("string")


    const orderResponse = await request.post(orderURL,
        {
            data: orderPayload,
            headers:{
                "authorization": token
            }
        }
    )

    const orderJson = await orderResponse.json()

    const orderID = await orderJson.orders[0]
    console.log(orderID);
    
    
})

test("Login into application via API", async ({page})=>{

    // addInitScript(arg, arg1) - This help us in running any script

    await page.addInitScript((value)=>{
        window.localStorage.setItem("token", value)
    }, token)

    await page.goto("https://rahulshettyacademy.com/client")
    await page.waitForTimeout(3000)
})



















// const a = {
//     "orders": [
//         "6b3472e3e8731b327001fae8"
//     ],
//     "productOrderId": [
//         "6960eac0c941646b7a8b3e68"
//     ],
//     "message": "Order Placed Successfully"
// }

// console.log(a.orders[0]);
