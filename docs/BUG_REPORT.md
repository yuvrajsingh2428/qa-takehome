# Defect / Bug Report

The following 7 confirmed defects were discovered by the automated QA Framework during the execution of the Smoke, Sanity, and Regression suites.

---

### BUG-001: Cart badge does not update dynamically when items are added
- **Severity**: Minor
- **Priority**: Medium
- **Environment**: All Browsers
- **Preconditions**: User is on the Store view.
- **Steps to Reproduce**:
  1. Click 'Add to Cart' on any product.
  2. Observe the Cart navigation badge in the header.
- **Expected Result**: The cart badge count should increment immediately.
- **Actual Result**: The cart badge remains '0' until the user navigates into the Cart view, at which point `updateBadge()` is triggered.
- **Code Reference**: `app.js` (The `addToCart` function does not call `updateBadge()` before `saveCart()`).

---

### BUG-002: Missing validation for empty Name field during checkout
- **Severity**: Major
- **Priority**: High
- **Environment**: All Browsers
- **Preconditions**: User is on the Checkout screen with items in their cart.
- **Steps to Reproduce**:
  1. Leave the 'Name' field completely empty.
  2. Enter a valid email address.
  3. Click 'Place Order'.
- **Expected Result**: Form submission is blocked. An error message states "Please enter a name."
- **Actual Result**: The order is placed successfully with a blank customer name, resulting in a confirmation screen that says "Thank you, !".
- **Code Reference**: `app.js` (`placeOrder` function omits validation checks for `nameVal`).

---

### BUG-003: Confirmation page calculates 'Total Paid' using Subtotal instead of Grand Total
- **Severity**: Critical
- **Priority**: High
- **Environment**: All Browsers
- **Preconditions**: User has successfully placed an order.
- **Steps to Reproduce**:
  1. Add an item (e.g., $34.00) to the cart.
  2. Complete checkout.
  3. Observe the "Total paid" figure on the Confirmation screen.
- **Expected Result**: Total paid should include Tax and Shipping (e.g., ~$41.72).
- **Actual Result**: Total paid strictly matches the base Subtotal ($34.00), mathematically ignoring Tax, Shipping, and Discounts.
- **Code Reference**: `app.js` (Renders `<p class="paid">Total paid: $${subtotal.toFixed(2)}</p>` instead of the calculated Grand Total).

---

### BUG-004: Duplicate discount codes can be applied indefinitely
- **Severity**: Critical
- **Priority**: High
- **Environment**: All Browsers
- **Preconditions**: User has an item in the cart.
- **Steps to Reproduce**:
  1. Open the Cart.
  2. Enter 'SAVE10' and click Apply.
  3. Enter 'SAVE10' again and click Apply.
- **Expected Result**: The system should reject the duplicate code application.
- **Actual Result**: The system accepts the code repeatedly, blindly pushing it to the `appliedDiscounts` array and compounding a 10% discount into a 20%, 30%, or 100% discount.

---

### BUG-005: System allows users to checkout and place an order with an empty cart
- **Severity**: Major
- **Priority**: Medium
- **Environment**: All Browsers
- **Preconditions**: Cart is completely empty.
- **Steps to Reproduce**:
  1. Open the Cart view.
  2. Click 'Proceed to Checkout'.
  3. Fill out the checkout form and click 'Place Order'.
- **Expected Result**: Proceed to Checkout button should be disabled, or the user should be blocked from placing an order for 0 items.
- **Actual Result**: The order goes through successfully, and a confirmation receipt is generated for 0 items totaling $0.00.

---

### BUG-006: Applied discounts persist across entirely new orders
- **Severity**: Major
- **Priority**: High
- **Environment**: All Browsers
- **Preconditions**: User has just completed an order using a discount code.
- **Steps to Reproduce**:
  1. Complete checkout using 'SAVE10'.
  2. On the Confirmation page, click 'Continue Shopping'.
  3. Add a new item to the cart and view the cart.
- **Expected Result**: The new cart should have no discounts applied.
- **Actual Result**: The 10% discount from the previous order is still active because `appliedDiscounts` was not wiped from `localStorage` upon order completion.

---

### BUG-007: Users can add out-of-stock items to the cart
- **Severity**: Minor
- **Priority**: Medium
- **Environment**: All Browsers
- **Preconditions**: Store contains an item with `stock: 0` (e.g., USB-C Cable).
- **Steps to Reproduce**:
  1. Locate 'USB-C Cable' on the store page.
  2. Click 'Add to Cart'.
- **Expected Result**: The 'Add to Cart' button should be disabled, or an error should occur preventing the addition.
- **Actual Result**: The item is successfully added to the cart, allowing the user to purchase an item with zero inventory.
