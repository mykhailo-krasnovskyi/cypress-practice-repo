import urls from "../../fixtures/urls.json"

class HomePage {
    get signInButton() {
        return cy.get('.header_signin');
    }

    visit() {
        cy.visit(urls.HOME_PAGE);
    }

    clickSignInButton() {
        this.signInButton.click();
    }
}

export default new HomePage();