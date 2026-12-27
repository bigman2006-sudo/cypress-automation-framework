const environment = require('../../config/environment')

describe('Kitchen Sink homepage', { tags: ['@smoke', '@regression'] }, () => {
  beforeEach(() => {
    cy.visit(environment.pages.home)
  })

  it('loads and shows the main heading', () => {
    cy.contains(environment.content.home.heading).should('be.visible')
  })

  it('opens the Querying page when clicked', () => {
    cy.get(environment.selectors.home.list)
      .contains(environment.content.home.queryingLink)
      .click()
    cy.url().should('include', environment.pages.querying)
  })
})