describe('Querying page', () => {
  beforeEach(() => {
    cy.visit('/commands/querying')
  })

  it('finds the button by its ID', () => {
    cy.get('#query-btn').should('contain', 'Button')
  })

  it('finds an element by data-test-id', () => {
    cy.getByTestId('test-example')
      .should('have.class', 'example')
      .and('contain', 'Div with')
  })
})