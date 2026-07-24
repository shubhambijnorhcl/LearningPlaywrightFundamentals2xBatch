# Playwright Test Suite

This repository contains Playwright end-to-end tests and reports.

## Prerequisites
- Node.js (>= 16) and npm
- Git

## Setup
1. Install dependencies:

   npm install

2. Install Playwright browsers:

   npx playwright install

## Running tests
- Run all tests:

  npx playwright test

- Run a specific test file:

  npx playwright test tests/Basics/SVG.spec.ts

- Run tests headed (show browser):

  npx playwright test --headed

- Run in debug mode:

  npx playwright test --debug

## Reports
- Playwright HTML report:

  npx playwright show-report

- Allure (if configured):

  # Generate and open Allure report
  npx allure generate allure-results -o allure-report --clean
  npx allure open allure-report

Note: Install `allure-commandline` if you don't have it: `npm i -D allure-commandline` or use a global install.

## Configuration
- The main Playwright configuration is `playwright.config.ts`.
- Test data and sessions are stored in `user-session.json` and `test-user-session.json`.

## Contributing
- Feel free to open issues or submit PRs. Follow existing test patterns when adding new tests.

## Contact
- For questions, reach out to the repository owner or maintainer.
