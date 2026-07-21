# Test Plan

## Scope
This test plan outlines the strategy, objectives, and scope of the QA Automation Framework developed for the storefront application. It covers end-to-end user workflows, feature validation, and boundary conditions. 

## Objectives
- Ensure the application successfully allows users to browse, cart, and purchase products.
- Validate complex state requirements (such as cart persistence and discount math).
- Isolate and identify potential defects before production release.
- Build an automated safety net to prevent future regressions.

## Features Tested
- **Product Catalog**: Rendering of items, prices, and stock availability.
- **Cart Management**: Adding items, modifying quantities, removing items, empty cart handling.
- **Discounts**: Valid, invalid, and duplicate code logic, case-sensitivity.
- **Calculations**: Accurate compounding of Subtotal, Tax (8%), Flat Shipping ($5.00), and Grand Total.
- **Checkout**: Form completion, boundary values, and required field validation.
- **Confirmation**: Final state display, post-order cart/discount clearing.
- **State Persistence**: Browser reload recovery and navigation flows.

## Features Not Tested
- **Backend API / Database**: The application currently relies on a client-side architecture using `localStorage`. Network mocking or API integration testing is out of scope.
- **Visual Design & Accessibility**: No strict Visual Regression Testing (VRT) or automated WCAG accessibility audits have been performed.
- **Cross-Device Testing**: Execution is limited to desktop viewports on standard Playwright browsers. Mobile emulation is out of scope.

## Test Strategy
The automation strategy is built on a fail-fast, independent execution model.

### Smoke Strategy
- **Focus**: The absolute critical path.
- **Goal**: Provide rapid feedback on whether the application is functionally viable. 
- **Execution**: Runs a single, end-to-end checkout flow.

### Sanity Strategy
- **Focus**: Deep, targeted feature validation.
- **Goal**: Ensure core business logic (e.g., modifying quantities, math calculations, validation errors) operates correctly.
- **Execution**: Granular tests that validate specific user actions and their immediate consequences.

### Regression Strategy
- **Focus**: Edge cases, boundaries, state persistence, and unexpected user inputs.
- **Goal**: Uncover elusive bugs that occur under abnormal usage or complex state combinations.
- **Execution**: Comprehensive testing of long strings, duplicate discounts, empty carts, and browser reloads.

## Risk Analysis
- **Client-Side State Tampering**: Since state is managed exclusively in `localStorage`, it is highly susceptible to client-side manipulation.
- **Mathematical Imprecision**: JavaScript floating-point errors (`0.1 + 0.2`) risk affecting the grand total calculation. Tests dynamically calculate expected totals to monitor this risk.
- **Lack of Backend Validation**: Certain bugs (like checking out with an empty cart or duplicate discounts) easily pass the UI layer because there is no server-side validation to catch them.

## Entry Criteria
- Code has been successfully compiled and deployed to the target environment.
- The automation framework environment is correctly configured (Node modules installed, Playwright browsers downloaded).

## Exit Criteria
- 100% of the defined Smoke, Sanity, and Regression suites have been executed.
- All test failures have been triaged.
- Genuine automation defects are fixed.
- Genuine application defects are logged and reported.

## Assumptions
- The application UI is relatively stable. 
- `app.js` and `index.html` act as the source of truth for functionality.
- Tests are permitted to run in parallel utilizing multiple workers.

## Test Environment
- **Local Development**: Node.js 18+
- **Browsers**: Chromium, Firefox, WebKit (Apple Safari)
- **Framework**: Playwright v1.40+ (or equivalent latest version)
