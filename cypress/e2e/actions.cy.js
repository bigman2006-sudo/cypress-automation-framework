import actionsPage from '../pages/ActionsPage'

describe('Actions page', () => {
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
    actionsPage.selectFruit('apples')
    actionsPage.fruitDropdown().should('have.value', 'fr-apples')
  })

  it('ticks checkboxes 1 and 3', () => {
    actionsPage.checkBoxes(['checkbox1', 'checkbox3'])
      .should('be.checked')
  })

  it('chooses radio button 2', () => {
    actionsPage.chooseRadio('radio2')
      .should('be.checked')
  })
})