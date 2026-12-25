// Custom command: find an element by its data-test-id attribute
// Usage: cy.getByTestId('test-example')
Cypress.Commands.add('getByTestId', (id) => {
  return cy.get(`[data-test-id="${id}"]`)
})