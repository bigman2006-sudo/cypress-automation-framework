const environment = require('../../config/environment')

describe('Traversal page', { tags: ['@regression'] }, () => {
  beforeEach(() => {
    cy.visit(environment.pages.traversal)
  })

  it('checks first and last breadcrumb items', () => {
    cy.get(environment.selectors.traversal.breadcrumbItems)
      .first()
      .should('contain', environment.content.traversal.first)

    cy.get(environment.selectors.traversal.breadcrumbItems)
      .last()
      .should('contain', environment.content.traversal.last)
  })

  it('checks the middle breadcrumb item', () => {
    cy.get(environment.selectors.traversal.breadcrumbItems)
      .should('have.length', environment.content.traversal.count)

    cy.get(environment.selectors.traversal.breadcrumbItems)
      .eq(1)
      .should('contain', environment.content.traversal.middle)
  })
})