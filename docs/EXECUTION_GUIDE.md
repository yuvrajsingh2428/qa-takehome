# Execution Guide

This document provides instructions on how to install dependencies, run the test suites, and view reports.

## Prerequisites
- **Node.js**: v18.x or higher.
- **NPM**: v8.x or higher.
- **Git**: To clone the repository.

## Installation
1. Navigate to the project root directory in your terminal.
2. Install the standard Node dependencies:
   ```bash
   npm install
   ```

## Browser Installation
Playwright requires its own specific browser binaries to guarantee consistent execution. Install them using:
```bash
npx playwright install --with-deps
```

---

## Running Tests

### Run All Tests
To run the entire automation suite (Smoke, Sanity, Regression) across all configured browsers in headless mode:
```bash
npx playwright test
```

### Run Smoke Suite Only
To run only the critical path tests:
```bash
npx playwright test tests/smoke
```

### Run Sanity Suite Only
To run targeted feature validation tests:
```bash
npx playwright test tests/sanity
```

### Run Regression Suite Only
To run boundary, edge-case, and state tests:
```bash
npx playwright test tests/regression
```

### Run in Headed Mode (Visual)
To watch the tests execute visibly on your screen (useful for debugging):
```bash
npx playwright test --headed
```

### Run Playwright UI Mode
To launch the interactive Playwright UI, which allows you to run, debug, and trace tests individually:
```bash
npx playwright test --ui
```

---

## View Reports

If any tests fail, Playwright will automatically generate and open an HTML report. You can manually view this report at any time by running:
```bash
npx playwright show-report
```

## Troubleshooting

- **`Error: strict mode violation`**: If you see this, a locator matches more than one element. Use Playwright UI (`--ui`) to inspect the DOM and refine the locator in the Page Object.
- **`TimeoutError: page.goto: net::ERR_CONNECTION_REFUSED`**: Ensure the local web server hosting the application is running. The framework is currently configured to use `file://` protocols or a local static server if defined in `playwright.config.ts`.
- **Expected Failures**: Note that currently, 7 tests will intentionally fail. These are not automation errors; they correspond to the 7 genuine application defects documented in `BUG_REPORT.md`.
