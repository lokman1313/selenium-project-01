import SignIn from "../pages/auth/signIn.js";

const logReg = new SignIn();
 await logReg.browserOpen();
 await logReg.clickLoginLink();
 await logReg.enterEmail();
 await logReg.enterPassword();
 await logReg.clickRememberMe();
 await logReg.clickLoginButton();
 await logReg.clickBookBtn();
 await logReg.selectShortBy();
 await logReg.pageSizeSelect();
 await logReg.searchItem();
 await logReg.clickSearch();
 await logReg.slowDown(3000);
await logReg.browserClose();
