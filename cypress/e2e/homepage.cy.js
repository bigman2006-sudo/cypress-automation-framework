describe('Kitchen Sink homepage', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('loads and shows the main heading', () => {
    cy.contains('Kitchen Sink').should('be.visible')
  })

  it('opens the Querying page when clicked', () => {
    cy.get('.home-list').contains('Querying').click()
    cy.url().should('include', '/commands/querying')
  })
})