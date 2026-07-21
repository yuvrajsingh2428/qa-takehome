# Manual Test Cases

The following test cases document the scenarios that have been automated within the framework. 

---

### TC-01: End-to-End Checkout Flow (Smoke)
- **Module**: E2E
- **Priority**: High
- **Preconditions**: Application is loaded, store has available products.
- **Steps**:
  1. Add 'Laptop Stand' to the cart.
  2. Add 'Wireless Headphones' to the cart.
  3. Navigate to the Cart.
  4. Proceed to Checkout.
  5. Fill in 'Name' and 'Email' with valid data.
  6. Click 'Place Order'.
- **Expected Result**: User is redirected to the Confirmation page showing a "Thank you" message.

---

### TC-02: Modify Cart Quantities (Sanity)
- **Module**: Cart
- **Priority**: Medium
- **Preconditions**: User has '1080p Webcam' in the cart.
- **Steps**:
  1. Open the Cart.
  2. Click the '+' button next to the item.
  3. Click the '-' button next to the item.
  4. Click the 'Remove' button.
- **Expected Result**: Subtotals update accurately with each click, and the item disappears from the cart upon removal.

---

### TC-03: Apply Valid Discount Code (Sanity)
- **Module**: Checkout Calculations
- **Priority**: High
- **Preconditions**: User has items in the cart.
- **Steps**:
  1. Open Cart.
  2. Enter 'SAVE10' into the discount input.
  3. Click Apply.
- **Expected Result**: "Discount applied." message appears. The Subtotal decreases by 10%, and the Grand Total updates correctly.

---

### TC-04: Apply Invalid Discount Code (Sanity)
- **Module**: Checkout Calculations
- **Priority**: Low
- **Preconditions**: User has items in the cart.
- **Steps**:
  1. Open Cart.
  2. Enter 'FAKECODE' into the discount input.
  3. Click Apply.
- **Expected Result**: "Invalid code." message appears. Totals remain unchanged.

---

### TC-05: Order Summary Calculation Precision (Sanity)
- **Module**: Checkout Calculations
- **Priority**: High
- **Preconditions**: Cart contains 'Laptop Stand' ($34.00) and 'Mechanical Keyboard' ($119.99).
- **Steps**:
  1. Open Cart.
  2. Apply 'SAVE10' discount.
  3. Review Subtotal, Tax, Shipping, and Total.
- **Expected Result**: 
  - Subtotal equals sum of item prices ($153.99)
  - Discount is 10% of Subtotal ($15.40)
  - Tax is 8% of Subtotal ($12.32)
  - Shipping is Flat $5.00
  - Grand Total mathematically resolves to Subtotal - Discount + Tax + Shipping ($155.91).

---

### TC-06: Checkout Required Fields (Sanity)
- **Module**: Checkout
- **Priority**: High
- **Preconditions**: User is on the Checkout screen.
- **Steps**:
  1. Leave the 'Name' field blank.
  2. Leave the 'Email' field blank.
  3. Click 'Place Order'.
- **Expected Result**: Order should not proceed. An error message "Please enter a name." and "Please enter a valid email." should be displayed.

---

### TC-07: Confirmation Page Order Accuracy (Sanity)
- **Module**: Confirmation
- **Priority**: High
- **Preconditions**: User has placed a valid order.
- **Steps**:
  1. View Confirmation screen.
  2. Inspect the Item Count.
  3. Inspect the Total Paid amount.
- **Expected Result**: Item count matches the quantity ordered. Total Paid matches the calculated Grand Total, not just the raw Subtotal.

---

### TC-08: Cart State Persistence (Regression)
- **Module**: Application State
- **Priority**: Medium
- **Preconditions**: User has added an item to the cart.
- **Steps**:
  1. Reload the browser page.
  2. Navigate to the Cart.
- **Expected Result**: The previously added item remains in the cart, preventing data loss on accidental refresh.

---

### TC-09: Duplicate Discount Codes (Regression)
- **Module**: Checkout Calculations
- **Priority**: Medium
- **Preconditions**: User has applied 'SAVE10'.
- **Steps**:
  1. Open Cart.
  2. Enter 'SAVE10' again and click Apply.
- **Expected Result**: System rejects the duplicate code or warns the user. The discount amount does NOT compound or double.

---

### TC-10: Empty Cart Checkout (Regression)
- **Module**: Checkout
- **Priority**: Low
- **Preconditions**: Cart contains 0 items.
- **Steps**:
  1. Open Cart.
  2. Click 'Proceed to Checkout'.
  3. Complete Checkout form and place order.
- **Expected Result**: The system should disable the checkout button or throw an error. Users should not be able to order 0 items.

---

### TC-11: Post-Order State Clearing (Regression)
- **Module**: Application State
- **Priority**: High
- **Preconditions**: User has just completed an order with a discount applied.
- **Steps**:
  1. Click 'Continue Shopping' to return to the store.
  2. Add a new item to the cart.
  3. View the new cart.
- **Expected Result**: The previous discount is cleared and does not automatically apply to the new order.
