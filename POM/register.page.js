class RegisterPage {
    open() {
        return browser.url('https://demo.automationtesting.in/Register.html');
        
    }

    get firstName() {
        return $('input[placeholder="First Name"]');
    }

    get lastName() {
        return $('input[placeholder="Last Name"]');
    }

    get address() {
        return $('textarea[ng-model="Adress"]');
    }

    get email() {
        return $('input[type="email"]');
    }

    get phone() {
        return $('input[type="tel"]');
    }

    get maleGender() {
        return $('input[value="Male"]');
    }

    get femaleGender() {
        return $('input[value="FeMale"]');
    }

    hobbyCheckbox(hobby) {
        const hobbyMap = {
            Cricket: '#checkbox1',
            Movies: '#checkbox2',
            Hockey: '#checkbox3'
        };
        return $(hobbyMap[hobby] || '#checkbox1');
    }

    get languageDropdown() {
        return $('#msdd');
    }

    languageOption(language) {
        return $(`//li//a[normalize-space(text())="${language}"]`);
    }

    get skills() {
        return $('#Skills');
    }

    get country() {
        return $('#country');
    }

    get selectCountryInput() {
        return $('.select2-search__field');
    }

    get selectCountryDropdown() {
        return $('.select2-selection');
    }

    get year() {
        return $('#yearbox');
    }

    get month() {
        return $('select[placeholder="Month"]');
    }

    get day() {
        return $('#daybox');
    }

    get password() {
        return $('#firstpassword');
    }

    get confirmPassword() {
        return $('#secondpassword');
    }

    get submitButton() {
        return $('#submitbtn');
    }

    async setName(firstName, lastName) {
        await this.firstName.setValue(firstName);
        await this.lastName.setValue(lastName);
    }

    async setAddress(address) {
        await this.address.setValue(address);
    }

    async setEmail(email) {
        await this.email.setValue(email);
    }

    async setPhone(phone) {
        await this.phone.setValue(phone);
    }

    async setGender(gender) {
        if (gender.toLowerCase() === 'female') {
            await this.femaleGender.click();
        } else {
            await this.maleGender.click();
        }
    }

    async setHobbies(hobbies = []) {
        for (const hobby of hobbies) {
            const checkbox = this.hobbyCheckbox(hobby);
            if (await checkbox.isExisting() && !await checkbox.isSelected()) {
                await checkbox.click();
            }
        }
    }

    async selectLanguages(languages = []) {
        await this.languageDropdown.waitForExist({ timeout: 10000 });
        await this.languageDropdown.click();
        for (const language of languages) {
            const option = this.languageOption(language);
            if (await option.waitForExist({ timeout: 5000 })) {
                await option.click();
            } else {
                console.warn(`Language option not found: ${language}`);
            }
        }
        await this.languageDropdown.click();
    }

    async selectSkill(skill) {
        await this.skills.selectByVisibleText(skill);
    }

    async selectCountry(country) {
        await this.country.waitForExist({ timeout: 15000 });
        try {
            await this.country.selectByVisibleText(country);
            return;
        } catch (error) {
            console.log('Direct select failed, attempting search fallback');
        }
        await this.selectCountrySearch(country);
    }

    async selectCountrySearch(country) {
        await this.selectCountryDropdown.waitForExist({ timeout: 15000 });
        await browser.execute((el) => el.click(), this.selectCountryDropdown);
        await this.selectCountryInput.waitForExist({ timeout: 15000 });
        await this.selectCountryInput.setValue(country);
        await browser.keys(['Enter']);
    }

    async acceptAlertIfPresent() {
        try {
            await browser.getAlertText();
            await browser.acceptAlert();
        } catch (error) {
            const message = String(error.message || error);
            if (/no alert open|no such alert|unexpected alert open|no such element/i.test(message)) {
                return;
            }
            throw error;
        }
    }

    get popupCloseButtons() {
        return $$('button[title="Close"], button.close, .close, .close-btn, .popup-close, .modal-close, .btn-close, .close-modal');
    }

    async closePopupIfPresent() {
        const buttons = await this.popupCloseButtons;
        for (const button of buttons) {
            if (await button.isDisplayed() && await button.isClickable()) {
                await button.click();
            }
        }
    }

    async handleAlertAndPopups() {
        await this.acceptAlertIfPresent();
        await this.closePopupIfPresent();
    }

    async setDateOfBirth(year, month, day) {
        await this.year.selectByVisibleText(year);
        await this.month.selectByVisibleText(month);
        await this.day.selectByVisibleText(day);
    }

    async setPassword(password, confirmPassword) {
        await this.password.setValue(password);
        await this.confirmPassword.setValue(confirmPassword);
    }

    async submit() {
        await this.submitButton.click();
    }
}

export default new RegisterPage();
