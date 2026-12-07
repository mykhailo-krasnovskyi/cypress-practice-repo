/// <reference types="cypress" />

describe('Sign In Form', () => {

    beforeEach(() => {
        cy.visit('https://guest:welcome2qauto@qauto.forstudy.space/');
        cy.get('.header_signin').click();
    })

    it.only('1. Successful sign in', () => {
        // Open page
        // Open Sign In Form
        // Enter Email
        let randomNumbers = Date.now();
        let email = `michael.krasnovskyi+${randomNumbers}@gmail.com`
        cy.get('#signinEmail').type(email);
        // Enter Password
        cy.get('#signinPassword').type('ZSgeVQhuU3qkvlG');
        // Click Login button
        cy.contains('.btn-primary', 'Login').click();
        // Verify user is logged in
        cy.contains('You have been successfully logged in').should('be.visible');
        cy.url().should('eq', 'https://qauto.forstudy.space/panel/garage');
    })

    it('2. Sign In with empty email', () => {
        cy.get('#signinEmail').focus();
        cy.get('#signinEmail').blur();
        cy.contains('Email required').should('be.visible');
        // cy.get('.invalid-feedback').children('p').should('have.text', 'Email required');
    })

    it('3. Sign In with empty password', () => {
        cy.get('#signinPassword').focus();
        cy.get('#signinPassword').blur();
        cy.contains('Password required').should('be.visible');
    })

    it('4. Sign In with wrong credentials', () => {
        cy.get('#signinEmail').type('michael.krasnovskyi+testUser1@gmail.com');
        cy.get('#signinPassword').type('fsafsafas');
        cy.contains('.btn-primary', 'Login').click();
        cy.contains('Wrong email or password').should('be.visible');
    })

    it('5. Redirect to Registration Form', () => {
        cy.contains('Registration').click();
        cy.contains('.modal-title', 'Registration').should('be.visible');
    })
})


