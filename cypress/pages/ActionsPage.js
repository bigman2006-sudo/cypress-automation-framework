import environment from '../../config/environment'

class ActionsPage {
  visit() {
    cy.visit(environment.pages.actions)
  }

  typeEmail(email) {
    cy.get(environment.selectors.actions.email).type(email)
  }

  emailInput() {
    return cy.get(environment.selectors.actions.email)
  }

  selectFruit(fruit) {
    cy.get(environment.selectors.actions.fruitSelect).select(fruit)
  }

  fruitDropdown() {
    return cy.get(environment.selectors.actions.fruitSelect)
  }

  checkBoxes(values) {
    return cy.get(environment.selectors.actions.checkboxes)
      .not(environment.selectors.actions.notDisabled)
      .check(values)
  }

  chooseRadio(value) {
    return cy.get(environment.selectors.actions.radios)
      .not(environment.selectors.actions.notDisabled)
      .check(value)
  }
}

export default new ActionsPage()