/// <reference types="cypress" />

beforeEach(() => {
    cy.visit('https://guest:welcome2qauto@qauto.forstudy.space/');
})

it('Click', () => {
    cy.contains('Sign up').click();
})

it('Type + Clear', () => {
    cy.contains('Sign up').click();
    cy.get('#signupName').type('Hello');
    cy.get('#signupName').clear();
    cy.get('#signupName').type('Hello', { delay: 500 });
})

it('Select', () => {
    cy.contains('Guest log in').click();
    cy.contains('Add car').click();
    cy.get('#addCarBrand').select('BMW');
    cy.get('#addCarBrand').should('have.value', ('1: 2'));
})

it('Select', () => {
    cy.contains('Guest log in').click();
    cy.contains('Add car').click();
    cy.get('#addCarBrand').select('BMW');
    cy.get('#addCarBrand').should('have.value', ('1: 2'));
})

it('Checkboxes', () => {
    cy.visit('https://practice.expandtesting.com/checkboxes');
    cy.get('#checkbox1').check();
    cy.get('#checkbox1').should('be.checked');
    cy.get('#checkbox2').should('be.checked');
    cy.get('#checkbox1').uncheck();
    cy.get('#checkbox1').should('not.be.checked');
})

it('ScrollIntoView', () => {
    // cy.get('.icon-instagram').should('be.visible');
    // cy.get('.icon-instagram').click();
    cy.get('.icon-instagram').scrollIntoView();
})

it('Focus + Blur', () => {
    cy.contains('Sign In').click();
    cy.get('#signinEmail').focus();
    cy.get('#signinEmail').should('be.focused');
    cy.get('#signinEmail').blur();
})

it.only('Multiple Tabs', () => {
    cy.get('.icon-instagram').parent().invoke('removeAttr', 'target').click();
    cy.origin('https://www.instagram.com', () => {
        cy.contains("Profile isn't available").should('be.visible');
    })
})