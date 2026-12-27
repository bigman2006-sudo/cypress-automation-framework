const environment = require('../../config/environment')
const api = environment.externalApi
const postsUrl = `${api.baseUrl}${api.posts}`

describe('API Testing', { tags: ['@smoke', '@regression'] }, () => {
  it('GET - should return list of posts', () => {
    cy.request(api.methods.get, postsUrl)
      .then((response) => {
        expect(response.status).to.eq(api.status.ok)
        expect(response.body).to.have.length(api.expectedPostCount)
        expect(response.body[0]).to.have.property('title')
      })
  })

  it('POST - should create a new post', () => {
    cy.request(api.methods.post, postsUrl, api.newPost)
      .then((response) => {
        expect(response.status).to.eq(api.status.created)
        expect(response.body.title).to.eq(api.newPost.title)
      })
  })

  it('GET - negative, should return 404 for wrong id', () => {
    cy.request({
      method: api.methods.get,
      url: `${postsUrl}/${api.wrongPostId}`,
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(api.status.notFound)
    })
  })
})