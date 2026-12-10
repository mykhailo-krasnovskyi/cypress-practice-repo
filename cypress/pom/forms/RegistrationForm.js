class RegistrationForm {
    get formTitle() {
        return cy.contains('.modal-title', 'Registration');
    }
}

export default new RegistrationForm();