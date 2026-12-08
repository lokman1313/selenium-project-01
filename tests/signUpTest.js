import SignUp from "../pages/auth/signUp.js";


describe("signUp test", function(){
    it("shuld be successfully signUp with velaid credentials", async function(){
        const result = new SignUp();
 await result.browserOpen();
 await result.clickRegisterLink();
 await result.slowDown(2000)
 await result.selectGender();
 await result.enterFirstName();
 await result.slowDown(2000)
 await result.enterLastName();
 await result.enterEmail();
 await result.slowDown(2000)
 await result.enterPassword();
 await result.enterConfirmPassword();
 await result.slowDown(2000)
 await result.clickRegisterButton();
 await result.clickContinueButton();
 await result.browserClose();
    })
})