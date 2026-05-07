import { expect as expectChai } from 'chai'; // Alias Chai's expect
import { expect as expectWDIO } from '@wdio/globals'; // WebdriverIO's built-in expect

describe("Register User", ()=>{
it("test1", async ()=>{
    // Launch the browser and navigate to the URL
    await browser.url("https://automationexercise.com/");
        // Verify the page title
    const title = await browser.getTitle();
    expectWDIO(title).toEqual("Automation Exercise");
    await browser.$('//a[@href="/login"]').click();
    

})

















})