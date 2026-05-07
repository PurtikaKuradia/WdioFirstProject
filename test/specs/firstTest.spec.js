describe('First Test', () => {
    it('should open example.com and verify the title', async () => {
        await browser.url('https://testautomationpractice.blogspot.com/');
        await browser.$('#name').setValue('John Doe');
        await browser.$('#male').click();
        await browser.pause(2000); // Pause for 2 seconds to see the changes
    });
    it("demo test", async () => {
        await browser.url("testautomationpractice.blogspot.com/");
        await browser.setWindowSize(1920, 1080);
        await browser.$('#name').setValue('John Doe');
        await browser.$('#male').click();
        await browser.pause(2000); // Pause for 2 seconds to see the changes    

        //alert
        await browser.$('#alertBtn').click();
        console.log("Alert text: " + await browser.getAlertText());
        console.log(await browser.isAlertOpen());
        await browser.pause(2000);
        await browser.acceptAlert();
        await browser.sendAlertText("This is a prompt alert");

        //mouse actions
        
       await browser.$('[class="dropbtn"]').moveTo(); // hover over the dropdown menu
         await browser.$('[class="dropdown-content"] a=Link 1').click(); // click on the first link in the dropdown
         //dbclick
         await browser.$('#dblClkBtn').doubleClick();
         await browser.pause(2000);
         //drag and drop
         (await browser.$('[class="dropbtn"]')).dragAndDrop(browser.$(''));

         //frames
         await browser.switchToFrame('');
         await browser.switchToFrame(null); // switch back to the main content
         await browser.switchToParentFrame(); // switch back to the parent frame

         //window handling
         let handle = await browser.getWindowHandles();
         console.log("Current window handle: " + handle);
         await browser.switchToWindow(handle[1]); // switch to the new window
         await browser.switchWindow(''); // switch back to the original window
         await browser.newWindow('https://www.google.com'); // open a new window with the specified URL
         await browser.closeWindow();
         await browser.createWindow('https://www.google.com', 'tab'); // open a new tab with the specified URL
         await browser.closeWindow();
         await browser.pause(2000); 

         //scroll
         await browser.$('').scrollIntoView();

})
})