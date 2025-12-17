
# Nuvacure Automation

This repository contains a **Playwright-based end-to-end automation framework** for testing the Nuvacure web application.  
The framework follows the **Page Object Model (POM)** pattern and is designed to be **scalable, maintainable, and interview-ready**.

---

## Tech Stack

- **Language:** JavaScript (Node.js)
- **Automation Tool:** Playwright
- **Test Runner:** Playwright Test
- **Design Pattern:** Page Object Model (POM)
- **Reporting:** Playwright HTML Report

---

## Structure
playwright-framework/
│
├── pages/ # Page Object classes
│ ├── LoginPage.js
│ └── DashboardPage.js
│
├── tests/ # End-to-end tests
│ ├── login.spec.js
│ └── dashboard.spec.js
│
├── test-data/ # Test data and credentials
│ └── users.json
│
├── utils/ # Reusable helpers (future use)
│
├── playwright.config.js # Playwright configuration
├── package.json # Dependencies & scripts
├── README.md # Project documentation
└── .gitignore


---

## Quick Start

### 1. Install dependencies and Playwright browsers

```bash
npm install
npx playwright install

2. Run tests

Run all tests:

npx playwright test


Run a single test file in headed mode:

npx playwright test tests/login.spec.js --headed --reporter=list


View the HTML report:

npx playwright show-report

Playwright Configuration Highlights

The framework is configured with the following features:

Retries: Automatically retries failed tests

Screenshots: Captured only on failure

Videos: Retained on failure

Traces: Enabled on failure

Reports: HTML report generated after execution

Example configuration:

retries: 2,
screenshot: 'only-on-failure',
video: 'retain-on-failure',
trace: 'retain-on-failure'

Test Coverage
Login

Verify Login page UI elements

Verify successful login with valid credentials

Verify error message for invalid login

Verify Forgot Password navigation

Dashboard

Verify Doctor Portal dashboard elements

Verify Bay Admin Portal dashboard elements

Verify role-based menu visibility after login

How Tests Are Organized

Each Page Object is located in the pages/ folder and contains UI locators and reusable actions.

Test files inside the tests/ folder import Page Objects to perform end-to-end scenarios.

User credentials and role-based data are stored in test-data/users.json.

Global settings such as retries, screenshots, videos, and reports are defined in playwright.config.js.

Test Data Management

All test data is maintained in:

test-data/users.json


This avoids hard-coded values in test scripts and makes role-based testing easy and maintainable.

Failure Handling & Reports

On test failure, Playwright automatically captures:

Screenshot

Video recording

Trace file

Artifacts are stored in:

test-results/
playwright-report/


These artifacts help with debugging and root-cause analysis.

Adding New Tests

Create or update a Page Object inside the pages/ folder.

Add reusable actions and validations inside the Page Object.

Create a new test file inside the tests/ folder.

Import Page Objects and use data from test-data/users.json.

Design Pattern
Page Object Model (POM)

Separates test logic from UI locators

Improves reusability and readability

Makes maintenance easier when UI changes

Security

Do NOT commit real or sensitive credentials to the repository.

Replace credentials in test-data/users.json with:

Environment variables, or

A secrets manager when running in CI/CD pipelines

Future Enhancements

API test integration

CI/CD pipeline (GitHub Actions / Jenkins)

Multi-environment execution (QA / Staging / Prod)

TypeScript migration

Custom Playwright fixtures

Author

Nadesh
QA Automation Engineer



