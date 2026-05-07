describe("WebDriverIO Methods", function () {
    this.retries(2)
    it("WebElements Methods", async function () {
        await browser.url('https://demo.automationtesting.in/Register.html')
        await browser.maximizeWindow()
        await browser.pause(2000)
        const nameLabel = await browser.$('//label[contains(text(),"Full Name* ")]').getText()
        console.log(nameLabel)
    })
})