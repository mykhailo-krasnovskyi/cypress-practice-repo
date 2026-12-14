/// <reference types="cypress" />
import HomePage from "../../pom/pages/HomePage";
import SignInForm from "../../pom/forms/SignInForm";

describe('Intercept', () => {
    it('Show zero cars', () => {
        cy.intercept('**/cars', {
            "status": "ok",
            "data": []
        })
        HomePage.visit();
        HomePage.clickSignInButton();
        cy.env(['TEST_USER_EMAIL', 'TEST_USER_PASSWORD']).then(({ TEST_USER_EMAIL, TEST_USER_PASSWORD }) => {
            SignInForm.login(TEST_USER_EMAIL, TEST_USER_PASSWORD)
        })
        cy.contains('You don’t have any cars in your garage').should('be.visible');
    })

    it('Show wrong image', () => {
        cy.intercept('**/cars', {
            "status": "ok",
            "data": [
                {
                    "id": 593043,
                    "carBrandId": 5,
                    "carModelId": 21,
                    "initialMileage": 500,
                    "updatedMileageAt": "2026-12-13T10:45:45.000Z",
                    "carCreatedAt": "2026-12-13T10:45:45.000Z",
                    "mileage": 500,
                    "brand": "Fiat",
                    "model": "Panda",
                    "logo": "wrong.png"
                },
            ]
        })
        HomePage.visit();
        HomePage.clickSignInButton();
        cy.env(['TEST_USER_EMAIL', 'TEST_USER_PASSWORD']).then(({ TEST_USER_EMAIL, TEST_USER_PASSWORD }) => {
            SignInForm.login(TEST_USER_EMAIL, TEST_USER_PASSWORD)
        })
    })

})

describe('Request', () => {
    it.only('Public GET', () => {
        cy.request('GET', 'https://jsonplaceholder.typicode.com/posts').then((response) => {
            cy.log(JSON.stringify(response.body[0]));
            expect(response.status).eq(200);
            // cy.wrap(response.status).should('eq', 200);
            expect(response.body.length).eq(100);
            expect(response.body[3].id).eq(4);
        })
    })
})