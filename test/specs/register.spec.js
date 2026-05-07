import { expect as chaiExpect } from 'chai';
import RegisterPage from '../../POM/register.page.js';
import fs from 'fs';
import path from 'path';

const registerData = JSON.parse(
    fs.readFileSync(path.resolve('./test-data/registerData.json'), 'utf-8')
);

describe('Register Page POM Test', function () {
    this.timeout(120000);

    it('should register a user using POM and JSON test data', async function () {
        await RegisterPage.open();
        await browser.setWindowSize(1920, 1080);
        await RegisterPage.handleAlertAndPopups();

        await expect(browser).toHaveUrl('Register.html');
        await expect(browser).toHaveTitle('Register');
        // intentionally skip any photo/file upload field
        await RegisterPage.setName(registerData.firstName, registerData.lastName);
        await expect(RegisterPage.firstName).toHaveValue(registerData.firstName);
        await expect(RegisterPage.lastName).toHaveValue(registerData.lastName);

        await RegisterPage.setAddress(registerData.address);
        await expect(RegisterPage.address).toHaveValue(registerData.address);

        await RegisterPage.setEmail(registerData.email);
        await expect(RegisterPage.email).toHaveValue(registerData.email);

        await RegisterPage.setPhone(registerData.phone);
        await expect(RegisterPage.phone).toHaveValue(registerData.phone);

        await RegisterPage.setGender(registerData.gender);
        const selectedGender = registerData.gender.toLowerCase() === 'female' ? RegisterPage.femaleGender : RegisterPage.maleGender;
        await expect(selectedGender).toBeSelected();
        chaiExpect(await selectedGender.isSelected()).to.equal(true);

        await RegisterPage.setHobbies(registerData.hobbies);
        for (const hobby of registerData.hobbies) {
            const checkbox = RegisterPage.hobbyCheckbox(hobby);
            await expect(checkbox).toBeSelected();
            chaiExpect(await checkbox.isSelected()).to.equal(true);
        }

        await RegisterPage.selectLanguages(registerData.languages);
        for (const language of registerData.languages) {
            await expect(RegisterPage.languageDropdown).toHaveText(language);
        }

        await RegisterPage.selectSkill(registerData.skills);
        await expect(RegisterPage.skills).toHaveValue(registerData.skills);

        await RegisterPage.selectCountry(registerData.country);
        await expect(RegisterPage.country).toHaveValue(registerData.country);

        await RegisterPage.setDateOfBirth(registerData.birthYear, registerData.birthMonth, registerData.birthDay);
        await expect(RegisterPage.year).toHaveValue(registerData.birthYear);
        await expect(RegisterPage.month).toHaveValue(registerData.birthMonth);
        await expect(RegisterPage.day).toHaveValue(registerData.birthDay);

        await RegisterPage.setPassword(registerData.password, registerData.confirmPassword);
        await expect(RegisterPage.password).toHaveValue(registerData.password);
        await expect(RegisterPage.confirmPassword).toHaveValue(registerData.confirmPassword);

        await expect(RegisterPage.submitButton).toBeEnabled();
        chaiExpect(await RegisterPage.submitButton.isDisplayed()).to.equal(true);

        await RegisterPage.submit();
        await RegisterPage.handleAlertAndPopups();
    });
});
