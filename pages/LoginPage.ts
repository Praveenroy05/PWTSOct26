// Locators and methods related to Login Page ONLY

class LoginPage{


loginIntoApplication(username:string, password:string){
    // fill the username - username
    // fill the password - password
    // Click on login button
}

}

import {test, expect} from '@playwright/test'

test("", ({page})=>{
    let lp = new LoginPage()
    lp.loginIntoApplication("", "")

})