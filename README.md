# Cypress Automation Framework

End-to-end test automation framework built with Cypress, using the Page Object Model design pattern.

## Features

- Page Object Model: selectors and page actions live in page classes, tests stay clean
- Custom commands: reusable helpers like `cy.getByTestId`
- Fixtures: test data stored in JSON, not hardcoded in tests
- Base URL configured in `cypress.config.js` for short, readable visits
- npm scripts for running the full suite or a single spec

## Project Structure

```
cypress/
  e2e/        Test specs (homepage, querying, traversal, actions)
  pages/      Page Object classes
  fixtures/   Test data in JSON
  support/    Custom commands and global setup
```

## Prerequisites

- Node.js
- Google Chrome

## Installation

```
npm install
```

## Running Tests

Run all specs headless in Chrome:

```
npm test
```

Run only the Actions spec:

```
npm run test:actions
```

Open the Cypress Test Runner:

```
npm run open
```

## Test Coverage

10 tests across 4 spec files, covering page navigation, element querying, DOM traversal, and form actions (typing, dropdowns, checkboxes, radio buttons).