/// <reference types="cypress" />
import HomePage from "../pom/pages/HomePage";
import SignInForm from "../pom/forms/SignInForm";
import ToastMessages from "../pom/components/ToastMessages";
import GaragePage from "../pom/pages/GaragePage";

import urls from "../fixtures/urls.json"

describe('Garage Page', () => {
    beforeEach(() => {
        HomePage.visit();
        HomePage.clickSignInButton();
        cy.env(['TEST_USER_EMAIL', 'TEST_USER_PASSWORD']).then(({ TEST_USER_EMAIL, TEST_USER_PASSWORD }) => {
            SignInForm.login(TEST_USER_EMAIL, TEST_USER_PASSWORD)
        })
        ToastMessages.successfulLoginMessage.should('be.visible');
        cy.url().should('contain', urls.GARAGE_PAGE);
    })

    it('Add Ford Fusion', () => {
        GaragePage.addCar('Ford', 'Fusion');
        GaragePage.lastAddedCarName.should('have.text', 'Ford Fusion');
    })

    it('Add Audi Q7', () => {
        GaragePage.addCar('Audi', 'Q7');
        GaragePage.lastAddedCarName.should('have.text', 'Audi Q7');
    })

    it('Add BMW X5', () => {
        GaragePage.addCar('BMW', 'X5');
        GaragePage.lastAddedCarName.should('have.text', 'BMW X5');
    })

    it('Add Porsche 911', () => {
        GaragePage.addCar('Porsche', '911');
        GaragePage.lastAddedCarName.should('have.text', 'Porsche 911');
    })

    it('Add Fiat Scudo', () => {
        GaragePage.addCar('Fiat', 'Scudo');
        GaragePage.lastAddedCarName.should('have.text', 'Fiat Scudo');
    })
})