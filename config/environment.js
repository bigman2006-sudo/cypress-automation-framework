// MASTER FILE: change website details here only
const environment = {
  baseUrl: 'https://example.cypress.io',

  pages: {
    home: '/',
    querying: '/commands/querying',
    traversal: '/commands/traversal',
    actions: '/commands/actions',
    network: '/commands/network-requests'
  },

  api: {
    method: 'GET',
    successStatus: 200,
    endpoints: { comment: '**/comments/1' },
    stubComment: { email: 'bigman@test.com', body: 'Stubbed by us' }
  },

  externalApi: {
    baseUrl: 'https://jsonplaceholder.typicode.com',
    posts: '/posts',
    wrongPostId: 99999,
    methods: { get: 'GET', post: 'POST' },
    status: { ok: 200, created: 201, notFound: 404 },
    expectedPostCount: 100,
    newPost: { title: 'My first API test', body: 'Learning Cypress API', userId: 1 }
  },

  selectors: {
    home: { list: '.home-list' },
    querying: { btn: '#query-btn', exampleTestId: 'test-example' },
    traversal: { breadcrumbItems: '.traversal-breadcrumb li' },
    actions: {
      email: '.action-email',
      fruitSelect: '.action-select',
      checkboxes: '.action-checkboxes [type="checkbox"]',
      radios: '.action-radios [type="radio"]',
      notDisabled: '[disabled]'
    },
    network: { btn: '.network-btn', comment: '.network-comment' }
  },

  content: {
    home: { heading: 'Kitchen Sink', queryingLink: 'Querying' },
    querying: { btnText: 'Button', exampleClass: 'example', exampleText: 'Div with' },
    traversal: { first: 'Home', middle: 'Library', last: 'Data', count: 3 },
    actions: {
      fruit: 'apples',
      fruitValue: 'fr-apples',
      checkboxes: ['checkbox1', 'checkbox3'],
      radio: 'radio2'
    }
  },

  settings: { timeout: 10000, viewportWidth: 1280, viewportHeight: 720 }
}

module.exports = environment