# Cypress Automation Framework

[![Cypress Tests](https://github.com/bigman2006-sudo/cypress-automation-framework/actions/workflows/cypress.yml/badge.svg)](https://github.com/bigman2006-sudo/cypress-automation-framework/actions/workflows/cypress.yml)

An end-to-end test automation framework built with [Cypress](https://www.cypress.io/), designed to test web applications the way a real user would: opening pages, clicking buttons, filling forms, and checking that everything on screen behaves correctly.

The framework uses the **Page Object Model** design pattern, which keeps tests clean and easy to maintain. If the website changes, you update one page class instead of hunting through every test.

## What This Framework Does

- Opens web pages and verifies they load correctly
- Finds elements on the page (headings, buttons, links, form fields)
- Navigates the page structure (parent, child, and sibling elements)
- Interacts with forms: typing text, selecting dropdown options, ticking checkboxes, and choosing radio buttons
- Confirms every action worked by checking the result on screen

## Key Features

- **Page Object Model**: selectors and page actions live in page classes, so tests read like plain English
- **Custom commands**: reusable helpers such as `cy.getByTestId` remove repeated code
- **Fixtures**: test data is stored in JSON files, never hardcoded inside tests
- **Base URL**: configured once in `cypress.config.js`, so tests use short, readable visits like `cy.visit('/')`
- **npm scripts**: run the full suite or a single spec with one command
- **Continuous Integration**: GitHub Actions runs the full suite automatically on every push

## Project Structure

```
cypress/
  e2e/        Test specs: homepage, querying, traversal, actions
  pages/      Page Object classes, one per page
  fixtures/   Test data in JSON files
  support/    Custom commands and global setup
```

## Prerequisites

Before running the tests, make sure you have:

- [Node.js](https://nodejs.org/) installed
- Google Chrome installed

## Installation

Clone the repository, then install the dependencies:

```
git clone https://github.com/bigman2006-sudo/cypress-automation-framework.git
cd cypress-automation-framework
npm install
```

## Running the Tests

Run all specs headless in Chrome:

```
npm test
```

Run only the Actions spec:

```
npm run test:actions
```

Open the Cypress Test Runner to watch tests run in the browser:

```
npm run open
```

## Test Coverage

The suite contains **10 tests across 4 spec files**, covering:

| Spec | What it tests |
| --- | --- |
| Homepage | Page navigation and loading |
| Querying | Finding elements with different selectors |
| Traversal | Moving through the DOM: parent, children, siblings |
| Actions | Typing, dropdowns, checkboxes, radio buttons |

## Continuous Integration

Every push to the `main` branch triggers a GitHub Actions workflow that installs the project on a fresh Ubuntu machine and runs the full Cypress suite in Chrome. The badge at the top of this README shows the current status.