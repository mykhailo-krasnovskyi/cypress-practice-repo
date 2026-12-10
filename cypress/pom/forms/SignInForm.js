class SignInForm {
    get emailField() {
        return cy.get('#signinEmail');
    }

    get passwordField() {
        return cy.get('#signinPassword');
    }

    get loginButton() {
        return cy.contains('.btn-primary', 'Login');
    }

    get emptyEmailError() {
        return cy.contains('Email required');
    }

    get emptyPasswordError() {
        return cy.contains('Password required')
    }

    get wrongCredentialsError() {
        return cy.contains('Wrong email or password');
    }

    get registrationLink() {
        return cy.contains('Registration');
    }

    typeEmail(email) {
        this.emailField.type(email);
    }

    typePassword(password) {
        this.passwordField.type(password);
    }

    clickLoginButton() {
        this.loginButton.click();
    }

    login(email, password) {
        this.typeEmail(email);
        this.typePassword(password);
        this.clickLoginButton();
    }

    triggerErrorOnField(field) {
        field.focus();
        field.blur();
    }

    clickRegistrationLink() {
        this.registrationLink.click();
    }
}

export default new SignInForm();