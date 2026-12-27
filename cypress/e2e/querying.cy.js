const environment = require('../../config/environment')

describe('Querying page', { tags: ['@regression'] }, () => {
  beforeEach(() => {
    cy.visit(environment.pages.querying)
  })

  it('finds the button by its ID', () => {
    cy.get(environment.selectors.querying.btn)
      .should('contain', environment.content.querying.btnText)
  })

  it('finds an element by data-test-id', () => {
    cy.getByTestId(environment.selectors.querying.exampleTestId)
      .should('have.class', environment.content.querying.exampleClass)
      .and('contain', environment.content.querying.exampleText)
  })
})