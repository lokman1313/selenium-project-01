import { By } from "selenium-webdriver";
import Base from "../Base.js";


class SignUp extends Base {
  constructor() {
    super();

    //locetor
    this.RegisterLink = By.xpath("//a[@href='/register']");
    this.Gender= By.name("Gender");
    this.FirstName=By.id("FirstName");
    this.LastName = By.xpath("//input[@data-val-required='Last name is required.']");
    this.Email = By.id("Email");
    this.Password = By.id("Password");
    this.ConfirmPassword = By.id("ConfirmPassword");
    this.RegisterButton = By.id("register-button");
    this.ContinueButton = By.xpath("//input[@class='button-1 register-continue-button']");
  }
  async clickRegisterLink() {
    await this.waiteForElement(this.RegisterLink);
    await this.driver.findElement(this.RegisterLink).click();
  }
  async selectGender(){
    await this.driver.findElement(this.Gender).click();
  }

  async enterFirstName(){
    await this.driver.findElement(this.FirstName).sendKeys("lokman");
  }
  async enterLastName(){
    await this.driver.findElement(this.LastName).sendKeys("hossen");
  }
  async enterEmail(){
    await this.driver.findElement(this.Email).sendKeys("lokman43.hossen@example.com");
  }
  async enterPassword(){
    await this.driver.findElement(this.Password).sendKeys("Password123");
  }
  async enterConfirmPassword(){
    await this.driver.findElement(this.ConfirmPassword).sendKeys("Password123");
  }

  async clickRegisterButton() {
    await this.driver.findElement(this.RegisterButton).click();
  }

   async clickContinueButton() {
    await this.driver.findElement(this.ContinueButton).click();
  }

}

export default SignUp;