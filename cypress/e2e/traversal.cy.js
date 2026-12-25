describe('Traversal page', () => {
  beforeEach(() => {
    cy.visit('/commands/traversal')
  })

  it('checks first and last breadcrumb items', () => {
    cy.get('.traversal-breadcrumb li')
      .first()
      .should('contain', 'Home')

    cy.get('.traversal-breadcrumb li')
      .last()
      .should('contain', 'Data')
  })

  it('checks the middle breadcrumb item', () => {
    cy.get('.traversal-breadcrumb li')
      .should('have.length', 3)

    cy.get('.traversal-breadcrumb li')
      .eq(1)
      .should('contain', 'Library')
  })
})