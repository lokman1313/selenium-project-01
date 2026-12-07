import { By, Select, until } from 'selenium-webdriver';

import Base from '../Base.js';

class SignIn extends Base {
    constructor() {
        super();

        // login related locators
        this.LoginLink = By.xpath("//a[@href='/login']");
        this.Email = By.id("Email");
        this.Password = By.id("Password");
        this.RememberMe = By.id("RememberMe");
        this.LoginButton = By.xpath("//input[@value='Log in']");

        // product related locators
        this.BookBtn = By.xpath("//a[@href='/books']");
        this.ShortBy = By.id("products-orderby");
        this.pageSize = By.xpath("//select[@id='products-pagesize']");
        this.PageSearch = By.xpath("//input[@id='small-searchterms']");
        this.searchBtn = By.xpath("//input[@value='Search']");
    }

    async clickLoginLink() {
        await this.waiteForElement(this.LoginLink);
        await this.driver.findElement(this.LoginLink).click();
    }

    async enterEmail() {
        await this.waiteForElement(this.Email);
        await this.driver.findElement(this.Email).sendKeys('lokman43.hossen@example.com');
    }

    async enterPassword() {
        await this.waiteForElement(this.Password);
        await this.driver.findElement(this.Password).sendKeys('Password123');
    }

    async clickRememberMe() {
        await this.waiteForElement(this.RememberMe);
        await this.driver.findElement(this.RememberMe).click();
    }

    async clickLoginButton() {
        await this.waiteForElement(this.LoginButton);
        await this.driver.findElement(this.LoginButton).click();
    }

    async clickBookBtn() {
        await this.waiteForElement(this.BookBtn);
        await this.driver.findElement(this.BookBtn).click();
    }

    async selectShortBy(index = 3) {
        await this.waiteForElement(this.ShortBy);

        await this.driver.wait(async () => {
            try {
                const book = await this.driver.findElement(this.ShortBy);
                await this.driver.wait(until.elementIsVisible(book), 5000);
                const options = new Select(book);
                await options.selectByIndex(index);
                return true;
            } catch (err) {
                if (err.name === 'StaleElementReferenceError') {
                    return false;
                }
                throw err;
            }
        }, 10000, 'Could not select sort option due to stale element');
    }

    async pageSizeSelect(index = 0) {
        await this.waiteForElement(this.pageSize);

        await this.driver.wait(async () => {
            try {
                const size = await this.driver.findElement(this.pageSize);
                await this.driver.wait(until.elementIsVisible(size), 5000);
                const pg = new Select(size);
                await pg.selectByIndex(index);
                return true;
            } catch (err) {
                if (err.name === 'StaleElementReferenceError') {
                    return false;
                }
                throw err;
            }
        }, 10000, 'Could not select page size due to stale element');
    }

    async searchItem() {
        await this.waiteForElement(this.PageSearch);
        await this.driver.findElement(this.PageSearch).sendKeys('Computing and Internet');
    }

    async clickSearch() {
        await this.waiteForElement(this.searchBtn);
        await this.driver.findElement(this.searchBtn).click();
    }
}

export default SignIn;