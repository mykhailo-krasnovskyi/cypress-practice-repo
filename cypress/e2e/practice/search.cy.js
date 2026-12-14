/// <reference types="cypress" />

describe('Search elements practice', () => {

    beforeEach(() => {
        // cy.visit('https://qauto.forstudy.space', {
        //     auth: {
        //         username: 'guest',
        //         password: 'welcome2qauto',
        //     },
        // })

        cy.visit('https://guest:welcome2qauto@qauto.forstudy.space/');
    })

    it('cy.get()', () => {
        cy.get('h1');
        cy.get('button');
    })

    it('cy.contains()', () => {
        cy.contains('Do more!');
        cy.contains('h2', 'Contacts');
    })

    it('cy.find()', () => {
        cy.get('section.section.hero').find('button');
        cy.get('button');
        cy.get('section.section.hero button');
    })

    it('cy.children()', () => {
        cy.get('nav').children('a');
    })

    it('cy.parent()', () => {
        cy.get('nav').parent();
    })

    it('cy.parents()', () => {
        cy.get('nav').parents('header');
    })

    it('cy.closest()', () => {
        cy.get('nav').closest('nav');
    })

    it('cy.within()', () => {
        cy.get('.header_signin').click();
        cy.get('button');
        cy.get('app-signin-modal').within(() => {
            cy.get('button');
        })
    })

    it('first, last, eq ()', () => {
        cy.get('.socials_icon').first();
        cy.get('.socials_icon').last();
        cy.get('.socials_icon').eq(0);
        cy.get('.socials_icon').eq(3);
    })

    it('invoke() ', () => {
        // cy.get('h1').invoke('hide');
        // cy.wait(2000);
        // cy.get('h1').invoke('show');
        // cy.wait(2000);
        // cy.get('h1').invoke('hide');
        // cy.wait(2000);
        // cy.get('h1').invoke('show');
        // cy.get('h1').invoke('text')
    })


    it('then() ', () => {
        cy.get('h1').invoke('text').should('eq', 'Do more!');
        cy.get('h1').should('have.text', 'Do more!');
        cy.get('h1').invoke('text').then((text) => {
            cy.log(text);
            cy.log(text.toUpperCase());
        })
    })


    it('wrap() ', () => {
        let globalText;
        cy.get('h1').invoke('text').should('eq', 'Do more!');
        cy.get('h1').should('have.text', 'Do more!');
        cy.get('h1').invoke('text').then((text) => {
            cy.log(text);
            cy.wrap(text).should('not.be.NaN');
            globalText = text;
        })
        cy.log('Log:');
        cy.log(globalText);
        const string = 'Hello!'
        cy.wrap(string).should('eq', 'Hello!');
    })

    it('then() ', () => {
        const obj1 = { username: 'name', password: '123' };
        cy.wrap(obj1).its('username').should('eq', 'name');
    })

    it('each() ', () => {
        cy.get('button').each(($button) => {
            cy.log($button.text());
        });
    })

    it.only('aliases', () => {
        // const signInButton = cy.get('.header_signin');
        // signInButton.click();
        cy.get('.header_signin').as('signInButton');
        cy.get('@signInButton').click();
        cy.get('@signInButton').click();
    })

})