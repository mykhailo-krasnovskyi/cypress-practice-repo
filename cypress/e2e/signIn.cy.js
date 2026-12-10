/// <reference types="cypress" />
import HomePage from "../pom/pages/HomePage";
import SignInForm from "../pom/forms/SignInForm";
import ToastMessages from "../pom/components/ToastMessages";
import RegistrationForm from "../pom/forms/RegistrationForm";
import urls from "../fixtures/urls.json"

describe('Sign In Form', () => {

    beforeEach(() => {
        HomePage.visit();
        HomePage.clickSignInButton();
    })

    it.only('1. Successful sign in', () => {
        cy.env(['TEST_USER_EMAIL', 'TEST_USER_PASSWORD']).then(({ TEST_USER_EMAIL, TEST_USER_PASSWORD }) => {
            SignInForm.login(TEST_USER_EMAIL, TEST_USER_PASSWORD)
        })
        ToastMessages.successfulLoginMessage.should('be.visible');
        cy.url().should('contain', urls.GARAGE_PAGE);
    })

    it('2. Sign In with empty email', () => {
        SignInForm.triggerErrorOnField(SignInForm.emailField);
        SignInForm.emptyEmailError.should('be.visible');
    })

    it('3. Sign In with empty password', () => {
        SignInForm.triggerErrorOnField(SignInForm.passwordField);
        SignInForm.emptyPasswordError.should('be.visible');
    })

    it.only('4. Sign In with wrong credentials', () => {
        cy.env(['TEST_USER_EMAIL']).then(({ TEST_USER_EMAIL }) => {
            SignInForm.login(TEST_USER_EMAIL, 'fsafsafas')
        })
        SignInForm.wrongCredentialsError.should('be.visible');
    })

    it('5. Redirect to Registration Form', () => {
        SignInForm.clickRegistrationLink();
        RegistrationForm.formTitle.should('be.visible');
    })
})


