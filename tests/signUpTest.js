import SignUp from "../pages/auth/signUp.js";


const result = new SignUp();
 await result.browserOpen();
 await result.clickRegisterLink();
 await result.slowDown(4555)
 await result.selectGender();
 await result.enterFirstName();
 await result.slowDown(4555)
 await result.enterLastName();
 await result.enterEmail();
 await result.slowDown(4555)
 await result.enterPassword();
 await result.enterConfirmPassword();
 await result.slowDown(4555)
 await result.clickRegisterButton();
 await result.clickContinueButton();
//  await result.browserClose();