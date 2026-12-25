class ActionsPage {
  visit() {
    cy.visit('/commands/actions')
  }

  typeEmail(email) {
    cy.get('.action-email').type(email)
  }

  emailInput() {
    return cy.get('.action-email')
  }

  selectFruit(fruit) {
    cy.get('.action-select').select(fruit)
  }

  fruitDropdown() {
    return cy.get('.action-select')
  }

  checkBoxes(values) {
    return cy.get('.action-checkboxes [type="checkbox"]')
      .not('[disabled]')
      .check(values)
  }

  chooseRadio(value) {
    return cy.get('.action-radios [type="radio"]')
      .not('[disabled]')
      .check(value)
  }
}

export default new ActionsPage()