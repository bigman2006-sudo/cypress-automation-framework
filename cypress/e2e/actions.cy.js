import actionsPage from '../pages/ActionsPage'
import environment from '../../config/environment'

describe('Actions page', { tags: ['@regression'] }, () => {
  beforeEach(() => {
    actionsPage.visit()
  })

  it('types an email into the Actions page', () => {
    cy.fixture('user').then((user) => {
      actionsPage.typeEmail(user.email)
      actionsPage.emailInput().should('have.value', user.email)
    })
  })

  it('selects apples from the dropdown', () => {
    actionsPage.selectFruit(environment.content.actions.fruit)
    actionsPage.fruitDropdown()
      .should('have.value', environment.content.actions.fruitValue)
  })

  it('ticks checkboxes 1 and 3', () => {
    actionsPage.checkBoxes(environment.content.actions.checkboxes)
      .should('be.checked')
  })

  it('chooses radio button 2', () => {
    actionsPage.chooseRadio(environment.content.actions.radio)
      .should('be.checked')
  })
})