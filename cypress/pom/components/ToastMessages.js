class ToastMessage {
    get successfulLoginMessage() {
        return cy.contains('You have been successfully logged in');
    }
}

export default new ToastMessage();