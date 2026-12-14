import urls from "../../fixtures/urls.json"

class GaragePage {

    get addNewCarButton() {
        return cy.contains('.btn-primary', 'Add car');
    }

    get brandDropdown() {
        return cy.get('#addCarBrand');
    }

    get modelDropdown() {
        return cy.get('#addCarModel');
    }

    get mileageField() {
        return cy.get('#addCarMileage');
    }

    get submitAddingFormButton() {
        return cy.contains('.modal-content .btn-primary', 'Add');
    }

    get lastAddedCarName() {
        return cy.get('.car_name').first();
    }

    visit() {
        cy.visit(urls.GARAGE_PAGE);
    }

    openAddCarForm() {
        this.addNewCarButton.click();
    }

    selectBrand(brand) {
        this.brandDropdown.select(brand);
    }

    selectModel(model) {
        this.modelDropdown.select(model);
    }

    enterMileage(mileage) {
        this.mileageField.type(mileage);
    }

    submitAddingForm() {
        this.submitAddingFormButton.click();
    }

    addCar(brand, model) {
        this.openAddCarForm();
        this.selectBrand(brand);
        this.selectModel(model);
        this.enterMileage(5999);
        this.submitAddingForm();
    }
}

export default new GaragePage();


