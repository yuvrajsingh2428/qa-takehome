# Framework Architecture

## Overview
This automation framework was designed to reflect Enterprise SDET standards. It avoids "demo-level" anti-patterns (such as hardcoded waits, inline locators, and fragile selectors) in favor of a robust, maintainable, and highly readable architecture.

## Folder Structure Strategy
The project is strictly segregated by responsibility:
- **`/pages`**: Contains the Page Object Model (POM) classes. This is the only place where locators (CSS/XPath/Text) are defined.
- **`/tests`**: Contains the actual test specifications, divided logically by intent (`smoke`, `sanity`, `regression`). Tests never contain locators; they only orchestrate Page Objects.
- **`/fixtures`**: Contains Playwright custom fixtures. This handles the instantiation and lifecycle of Page Objects, injecting them directly into test signatures.
- **`/utils`**: Contains helper methods (e.g., `math.ts`) that calculate expected oracles without interacting with the UI.

## Why Playwright?
Playwright was chosen over Selenium or Cypress due to its:
- **Auto-Waiting**: Playwright automatically waits for elements to be actionable, eliminating the need for `sleep()` or custom explicit wait polling.
- **Web-First Assertions**: Methods like `toBeVisible()` automatically retry under the hood until the timeout is reached.
- **Cross-Browser Engine**: Native parallel execution across Chromium, Firefox, and WebKit without managing standalone drivers.
- **Isolated Contexts**: Every test runs in an isolated `BrowserContext`, ensuring zero state bleed between independent test cases.

## Why Page Object Model (POM)?
The Page Object Model was utilized to enforce the **DRY (Don't Repeat Yourself)** principle. 
If the application's checkout button ID changes from `#go-checkout` to `#btn-checkout`, the QA Engineer only needs to update *one* line of code in `CartPage.ts`, rather than updating 50 individual test files.

## Locator Strategy
Strict rules were enforced when selecting elements:
1. **User-Facing Attributes First**: Text (`getByText`), Labels (`getByLabel`), and Roles (`getByRole`) are prioritized because they test the application the way a human interacts with it.
2. **Resilient IDs**: When text is dynamic, static DOM IDs (`#view-cart`) are used.
3. **Avoid Fragile Selectors**: Deep structural CSS (`div > span > ul > li:nth-child(3)`) is strictly forbidden, as any minor layout change breaks the test.

## Fixture Strategy
Playwright's fixture injection was leveraged in `fixtures/testFixtures.ts`. Instead of manually instantiating classes in every `beforeEach` hook:
```typescript
// Anti-pattern
let storePage;
test.beforeEach(({ page }) => {
    storePage = new StorePage(page);
});
```
The framework automatically injects them into the test signature:
```typescript
// Best Practice
test('Verify store', async ({ storePage }) => {
    await storePage.open();
});
```
This adheres to the Dependency Injection design pattern, maximizing test readability.

## Utility Layer
To ensure the tests are verifying logic rather than hardcoded magic numbers, a mathematical oracle (`math.ts`) was created. Instead of asserting that `Total == 155.91`, the framework dynamically calculates expected totals based on the prices of items actually added to the cart during runtime.

## Design Principles Followed
- **SOLID (Single Responsibility)**: `StorePage` only handles the store; `CartPage` only handles the cart. `math.ts` handles math.
- **KISS (Keep It Simple, Stupid)**: Avoided over-engineered abstraction layers (no unnecessary cucumber/BDD wrappers). Tests are plain, readable TypeScript.
- **Independent Tests**: Every test establishes its own state. No test relies on the output of a previous test.
