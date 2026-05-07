import assert from 'assert';

describe('WebDriverIO starter', () => {
    it('should open example.com and verify the title', async () => {
        await browser.url('/');
        const title = await browser.getTitle();
        assert.strictEqual(title, 'Example Domain');
    });
});
