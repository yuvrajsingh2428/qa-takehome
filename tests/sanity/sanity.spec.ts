import { test, expect } from '../../fixtures/testFixtures';
import { calculateSubtotal, calculateDiscount, calculateTax, getShipping, calculateGrandTotal } from '../../utils/math';

test.describe('Sanity Suite - Feature Validation', () => {

  test('User can modify cart quantities and remove items', async ({ storePage, cartPage }) => {
    const product = 'Laptop Stand'; // Price $34.00
    await storePage.open();
    await storePage.addProductToCart(product);
    await storePage.openCart();
    await cartPage.verifyLoaded();

    // Verify initial state
    expect(await cartPage.getSubtotal()).toBe(34.00);

    // Quantity increase
    await cartPage.increaseQuantity(product);
    expect(await cartPage.getSubtotal()).toBe(68.00);

    // Quantity decrease
    await cartPage.decreaseQuantity(product);
    expect(await cartPage.getSubtotal()).toBe(34.00);

    // Remove product
    await cartPage.removeItem(product);
    await cartPage.verifyItemRemoved(product);
  });

  test('User can apply and validate discount codes', async ({ storePage, cartPage }) => {
    await storePage.open();
    await storePage.addProductToCart('Wireless Headphones');
    await storePage.openCart();
    
    // Invalid discount
    await cartPage.applyDiscount('INVALIDCODE');
    await cartPage.verifyDiscountMessage('Invalid code.');

    // Valid discount
    await cartPage.applyDiscount('SAVE10');
    await cartPage.verifyDiscountApplied();
  });

  test('Order summary calculates deterministic totals correctly', async ({ storePage, cartPage }) => {
    const price = 79.99; // Wireless Headphones
    const qty = 1;
    
    await storePage.open();
    await storePage.addProductToCart('Wireless Headphones');
    await storePage.openCart();
    await cartPage.applyDiscount('SAVE10');

    // Calculate expected values using math utilities
    const expectedSubtotal = calculateSubtotal([{ price, qty }]);
    const expectedDiscount = calculateDiscount(expectedSubtotal, 10);
    const expectedTax = calculateTax(expectedSubtotal);
    const expectedShipping = getShipping();
    const expectedGrandTotal = calculateGrandTotal(expectedSubtotal, expectedDiscount, expectedTax, expectedShipping);

    // Verify against UI extraction
    expect(await cartPage.getSubtotal()).toBe(expectedSubtotal);
    // Use toBeCloseTo to account for potential Javascript float precision differences
    expect(await cartPage.getTax()).toBeCloseTo(expectedTax, 2);
    expect(await cartPage.getShipping()).toBe(expectedShipping);
    expect(await cartPage.getGrandTotal()).toBeCloseTo(expectedGrandTotal, 2);
  });

  test('Checkout validates invalid and empty email addresses', async ({ storePage, cartPage, checkoutPage }) => {
    await storePage.open();
    await storePage.addProductToCart('Laptop Stand');
    await storePage.openCart();
    await cartPage.proceedToCheckout();
    
    // Empty email
    await checkoutPage.fillCheckoutForm('Test Name', '', 'Gift');
    await checkoutPage.placeOrder();
    await checkoutPage.verifyValidationError('Please enter a valid email.');

    // Invalid email (missing @)
    await checkoutPage.fillCheckoutForm('Test Name', 'invalidemail.com', '');
    await checkoutPage.placeOrder();
    await checkoutPage.verifyValidationError('Please enter a valid email.');
  });

  test('Checkout validates empty required fields', async ({ storePage, cartPage, checkoutPage }) => {
    await storePage.open();
    await storePage.addProductToCart('Laptop Stand');
    await storePage.openCart();
    await cartPage.proceedToCheckout();
    
    // Empty Name
    await checkoutPage.fillCheckoutForm('', 'valid@email.com');
    await checkoutPage.placeOrder();
    // Assuming Name is a required field, the application should throw a validation error.
    // This will expose a genuine defect if the application lacks this validation.
    await checkoutPage.verifyValidationError('Please enter a name.'); 
  });

  test('Confirmation page validation displays correct details', async ({ storePage, cartPage, checkoutPage, confirmationPage }) => {
    await storePage.open();
    await storePage.addProductToCart('Laptop Stand');
    await storePage.openCart();
    await cartPage.proceedToCheckout();
    
    await checkoutPage.fillCheckoutForm('Jane Doe', 'jane@test.com', 'Happy Birthday');
    await checkoutPage.placeOrder();
    
    await confirmationPage.verifyLoaded();
    await confirmationPage.verifyCustomerName('Jane Doe');
    await confirmationPage.verifyGiftMessage('Happy Birthday');
    
    // Verify "Total Paid" reflects the Grand Total, not the Subtotal
    const expectedSubtotal = 34.00;
    const expectedTax = calculateTax(expectedSubtotal);
    const expectedShipping = getShipping();
    const expectedGrandTotal = calculateGrandTotal(expectedSubtotal, 0, expectedTax, expectedShipping);
    
    const uiTotalPaid = await confirmationPage.getTotalPaid();
    expect(uiTotalPaid).toBeCloseTo(expectedGrandTotal, 2); // Exposes bug where Total Paid = Subtotal
  });

});
