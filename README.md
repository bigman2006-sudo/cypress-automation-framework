# Cypress Automation Framework

[![Cypress Tests](https://github.com/bigman2006-sudo/cypress-automation-framework/actions/workflows/cypress.yml/badge.svg)](https://github.com/bigman2006-sudo/cypress-automation-framework/actions/workflows/cypress.yml)

A complete end-to-end test automation framework built with Cypress and JavaScript. It covers UI testing, API testing, and network stubbing, with Page Object Model design, tag-based test selection, HTML reporting, automatic retries, flaky test detection, and full CI integration with GitHub Actions.

**15 tests across 6 spec files, running automatically on every push.**

## Key Features

- **UI Testing**: Navigation, element querying, DOM traversal, and user actions (typing, dropdowns, checkboxes, radio buttons)
- **API Testing**: GET and POST requests, status code validation (200, 201, 404), and response body assertions against a REST API
- **Network Stubbing**: Intercepting and stubbing network requests with `cy.intercept()` to test frontend behaviour without depending on a real backend
- **Page Object Model**: Page interactions are separated from test logic for maintainability
- **Centralised Configuration**: All URLs, selectors, test data, and settings live in one master config file (`config/environment.js`). Point the framework at a different website by changing one file
- **Custom Commands**: Reusable commands such as `cy.getByTestId()` for stable, readable selectors
- **Tag-Based Execution**: Run smoke or regression suites selectively using `@cypress/grep`
- **HTML Reporting**: Mochawesome reports with charts and embedded screenshots
- **Retries and Flaky Detection**: Failed tests retry up to 2 times in run mode. Any test that passes only after a retry is automatically recorded in `cypress/reports/flaky-tests.json`
- **Video and Screenshots**: Every run records video; screenshots are captured automatically on failure
- **Continuous Integration**: GitHub Actions runs the full suite in Chrome on every push and pull request, and uploads the HTML report, flaky test report, videos, and failure screenshots as downloadable artifacts

## Tech Stack

| Tool | Purpose |
| --- | --- |
| Cypress 16 | End-to-end, API, and network testing |
| JavaScript (Node.js) | Test and framework code |
| @cypress/grep | Tag-based test filtering (smoke / regression) |
| Mochawesome | HTML test reporting |
| GitHub Actions | Continuous integration |

## Project Structure

```
cypress-automation-framework/
├── .github/workflows/
│   └── cypress.yml          # CI pipeline
├── config/
│   └── environment.js       # Master config: URLs, selectors, test data, settings
├── cypress/
│   ├── e2e/                 # Test specs (6 files, 15 tests)
│   ├── fixtures/            # Test data files
│   ├── pages/               # Page Object Model classes
│   └── support/             # Custom commands and global setup
├── cypress.config.js        # Cypress configuration, retries, flaky detection
└── package.json
```

## Test Coverage

| Spec | Type | What it tests |
| --- | --- | --- |
| `homepage.cy.js` | UI | Page navigation and loading |
| `querying.cy.js` | UI | Finding elements with different selectors, including custom `getByTestId` command |
| `traversal.cy.js` | UI | Moving through the DOM: parent, children, siblings |
| `actions.cy.js` | UI | Typing, dropdowns, checkboxes, radio buttons (via Page Object Model) |
| `api.cy.js` | API | GET/POST requests, status codes 200/201/404, response validation |
| `intercept.cy.js` | Network | Stubbing API responses with `cy.intercept()` |

## Getting Started

### Prerequisites

- Node.js (LTS version recommended)
- npm

### Installation

```bash
git clone https://github.com/bigman2006-sudo/cypress-automation-framework.git
cd cypress-automation-framework
npm install
```

### Running Tests

Run the full suite headlessly in Chrome:

```bash
npm test
```

Run only the smoke suite (critical paths):

```bash
npm run test:smoke
```

Run the full regression suite:

```bash
npm run test:regression
```

Run a single spec:

```bash
npm run test:actions
```

Open the Cypress Test Runner to watch tests run in the browser:

```bash
npm run open
```

## Reports and Artifacts

After a run, the following are generated locally and uploaded as artifacts in CI:

| Artifact | Location | Description |
| --- | --- | --- |
| HTML report | `cypress/reports/html` | Mochawesome report with charts and embedded screenshots |
| Flaky tests | `cypress/reports/flaky-tests.json` | Tests that needed a retry, with spec, title, attempts, and final result |
| Videos | `cypress/videos` | Video recording of every spec |
| Screenshots | `cypress/screenshots` | Captured automatically on failure |

## Flaky Test Detection

Tests retry up to 2 times in run mode. A custom `after:run` hook in `cypress.config.js` inspects every test's attempts. Any test that required more than one attempt is written to `flaky-tests.json`, flagged as flaky if it eventually passed. This makes unstable tests visible instead of silently hiding them behind retries, both locally and as a CI artifact.

## Continuous Integration

Every push and pull request to the `main` branch triggers the GitHub Actions workflow in `.github/workflows/cypress.yml`, which:

1. Checks out the code on a fresh Ubuntu machine
2. Installs dependencies and runs the full Cypress suite in Chrome
3. Uploads the HTML report, flaky test report, and videos as artifacts (always, pass or fail)
4. Uploads screenshots as an artifact when a test fails

The badge at the top of this README shows the current build status.

## Design Decisions

- **One master config file**: URLs, selectors, expected content, API details, and settings are centralised in `config/environment.js`, so tests contain logic only, not hardcoded values. Retargeting the framework to another application means editing one file.
- **Retries with accountability**: Retries keep CI stable, but the flaky report ensures instability is tracked and fixed rather than ignored.
- **Tag-based suites**: Smoke tests give fast feedback on critical paths; the regression suite gives full coverage before release.