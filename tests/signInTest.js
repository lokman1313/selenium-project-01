import SignIn from "../pages/auth/signIn.js";

describe("sign in test", function () {
  it("shuld be successfully login with velaid credentials", async function () {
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
  });
});
