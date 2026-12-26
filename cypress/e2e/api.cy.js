describe('API Testing', () => {
  it('GET - should return list of posts', () => {
    cy.request('GET', 'https://jsonplaceholder.typicode.com/posts')
      .then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.length(100)
        expect(response.body[0]).to.have.property('title')
      })
  })

  it('POST - should create a new post', () => {
    cy.request('POST', 'https://jsonplaceholder.typicode.com/posts', {
      title: 'My first API test',
      body: 'Learning Cypress API',
      userId: 1
    }).then((response) => {
      expect(response.status).to.eq(201)
      expect(response.body.title).to.eq('My first API test')
    })
  })

  it('GET - negative, should return 404 for wrong id', () => {
    cy.request({
      method: 'GET',
      url: 'https://jsonplaceholder.typicode.com/posts/99999',
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(404)
    })
  })
})