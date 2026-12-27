const environment = require('../../config/environment')

describe('Network Intercept', { tags: ['@regression'] }, () => {
  it('waits for GET comment request after click', () => {
    cy.intercept(environment.api.method, environment.api.endpoints.comment).as('getComment')

    cy.visit(environment.pages.network)
    cy.get(environment.selectors.network.btn).click()

    cy.wait('@getComment').then((interception) => {
      expect(interception.response.statusCode).to.eq(environment.api.successStatus)
      expect(interception.response.body).to.have.property('email')
    })

    cy.get(environment.selectors.network.comment).should('not.be.empty')
  })

  it('shows stubbed comment from fake response', () => {
    cy.intercept(environment.api.method, environment.api.endpoints.comment, {
      statusCode: environment.api.successStatus,
      body: environment.api.stubComment
    }).as('stubbedComment')

    cy.visit(environment.pages.network)
    cy.get(environment.selectors.network.btn).click()
    cy.wait('@stubbedComment')

    cy.get(environment.selectors.network.comment)
      .should('contain', environment.api.stubComment.body)
  })
})