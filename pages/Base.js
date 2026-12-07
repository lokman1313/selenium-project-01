
import {Builder, Browser ,until} from 'selenium-webdriver';

class Base {
  constructor() {
    this.driver = new Builder().forBrowser(Browser.CHROME).build();
    
}

async slowDown(time){
  await new Promise((rt)=>{
    setTimeout(rt,time)
  })
}
//jekhane jekhane element ta thakbe oikhane wait korbe
async waiteForElement(locetor){
  await this.driver.wait(until.elementLocated(locetor), 3000);
}

  async browserOpen(){
     await this.driver.get('https://demowebshop.tricentis.com');
     await this.driver.manage().window().maximize();
  }
  

  async browserClose() {
    await this.driver.quit();
  }
}


 export default Base;