# QA Automation Take-Home Assignment

## Project Overview
This repository contains a production-quality QA Automation Framework designed to thoroughly test a sample e-commerce storefront. The framework is built using Playwright, TypeScript, and the Page Object Model (POM) architectural pattern to ensure high maintainability, readability, and reliability. 

## Objectives
- Deliver a robust, scalable test automation framework.
- Provide comprehensive test coverage across Smoke, Sanity, and Regression scenarios.
- Identify and document genuine product defects without weakening test assertions or using "flake-hiding" retries.
- Demonstrate senior-level SDET architectural decisions, including custom fixtures, strict locators, and dynamic mathematical oracles.

## Technology Stack
- **Framework**: Playwright Test
- **Language**: TypeScript
- **Assertion Library**: Playwright Web-First Assertions
- **Design Pattern**: Page Object Model (POM)

## Folder Structure
```
├── docs/                      # Extensive project documentation
├── fixtures/                  # Custom Playwright fixtures for POM initialization
├── pages/                     # Page Object classes (Base, Store, Cart, Checkout, Confirmation)
├── qa-app/                    # Application source code (Target under test)
├── tests/
│   ├── smoke/                 # Critical path testing
│   ├── sanity/                # Targeted feature validation
│   └── regression/            # Exhaustive boundary and edge-case testing
├── utils/                     # Helper modules (e.g., math calculations)
├── playwright.config.ts       # Global Playwright configuration
└── package.json               # Node.js dependencies and scripts
```

## Framework Architecture
The framework follows strict design principles (SOLID, DRY, KISS). It utilizes a `BasePage` to encapsulate common Playwright operations and dedicated Page Objects for each application view. A custom fixture (`testFixtures.ts`) automatically instantiates these Page Objects, keeping tests extremely clean and strictly conforming to the Arrange-Act-Assert pattern.

## Installation
Ensure you have Node.js (v18+) installed.
```bash
npm install
npx playwright install --with-deps
```

## Running Tests
Run all tests across Chromium, Firefox, and WebKit:
```bash
npx playwright test
```

*For more execution commands (headed mode, UI mode, specific suites), please see the [Execution Guide](docs/EXECUTION_GUIDE.md).*

## Test Suites
1. **Smoke Suite (`tests/smoke/`)**: Verifies the most critical user journey—browsing the store, adding items to the cart, and successfully checking out.
2. **Sanity Suite (`tests/sanity/`)**: Validates targeted business logic such as cart quantity modifications, discount codes, checkout validation, and mathematical accuracy of the order summary.
3. **Regression Suite (`tests/regression/`)**: Extensively tests edge cases, boundaries (e.g., negative quantities, extremely long input strings), error handling, and state persistence (e.g., reloading pages, completing an order).

## Browser Support
- Chromium (Google Chrome, Microsoft Edge)
- Firefox
- WebKit (Apple Safari)

## Design Decisions
- **No Mocking**: Tests run against the actual client-side application state to ensure realistic user journeys.
- **Strict Locators**: Leveraged accessibility roles, IDs, and precise text matching to ensure resilience against UI changes. 
- **Mathematical Oracles**: Instead of hardcoding expected grand totals, the framework dynamically calculates expected values using a custom `math.ts` utility that mimics real-world tax and shipping logic.
- **Fail-Fast Defect Exposure**: Genuine application defects intentionally fail the tests. No retries or bypassed assertions were used to hide product bugs.

## Known Application Defects
The automation framework successfully exposed several critical logic defects in the application. These include missing required field validations, duplicate discount vulnerabilities, and order state persistence bugs. 
*Detailed information on all 7 discovered defects can be found in the [Bug Report](docs/BUG_REPORT.md).*

## Future Improvements
- **Visual Regression Testing (VRT)**: Introduce Playwright's built-in visual comparisons for layout regressions.
- **API/Network Mocking**: For isolated component testing or forcing complex edge-case backend responses.
- **Continuous Integration (CI)**: GitHub Actions workflow to run the suite on every Pull Request.
