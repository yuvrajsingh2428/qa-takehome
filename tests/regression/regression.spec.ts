import { test, expect } from '../../fixtures/testFixtures';
import { calculateSubtotal, calculateDiscount, calculateTax, getShipping, calculateGrandTotal } from '../../utils/math';

test.describe('Regression Suite - Full Coverage', () => {

  test('Product Catalog renders fully and tracks stock correctly', async ({ storePage }) => {
    await storePage.open();
    
    // Verify all 5 products render
    const count = await storePage.getProductCount();
    expect(count).toBe(5);
    
    // Verify out of stock item information
    await storePage.verifyOutOfStock('USB-C Cable');
  });

  test('Cart allows adding multiple items, out-of-stock items, and handles boundaries', async ({ storePage, cartPage }) => {
    await storePage.open();
    
    // Multiple products
    await storePage.addProductToCart('Laptop Stand');
    
    // Add out-of-stock item (Bug: App allows it)
    await storePage.addProductToCart('USB-C Cable');

    await storePage.openCart();
    await cartPage.verifyLoaded();
    
    // Exposes BUG-007: Out-of-stock item should not be successfully added
    await cartPage.verifyItemRemoved('USB-C Cable'); // Fails, item is actually present
    
    // Verify item removal at 0 quantity
    await cartPage.decreaseQuantity('Laptop Stand'); // Drops to 0 and removes item
    
    // Subtotal should not drop below 0 for standard cart interactions
    const subtotal = await cartPage.getSubtotal();
    expect(subtotal).toBeGreaterThanOrEqual(0);
  });

  test('Cart removes multiple items and displays empty state', async ({ storePage, cartPage }) => {
    await storePage.open();
    await storePage.addProductToCart('Mechanical Keyboard');
    await storePage.addProductToCart('1080p Webcam');
    await storePage.openCart();

    // Remove multiple
    await cartPage.removeItem('Mechanical Keyboard');
    await cartPage.removeItem('1080p Webcam');

    // Empty cart behavior
    await expect(cartPage.page.getByText('Your cart is empty.')).toBeVisible();
  });

  test('State persistence: Cart and discounts persist across reloads', async ({ storePage, cartPage }) => {
    await storePage.open();
    await storePage.addProductToCart('Wireless Headphones');
    await storePage.openCart();
    
    await cartPage.applyDiscount('SAVE10');
    await cartPage.verifyDiscountApplied();
    
    // Reload page (App defaults back to Store view on load)
    await cartPage.page.reload();
    await storePage.openCart();
    
    // Verify item and discount persisted
    await cartPage.verifyItemPresent('Wireless Headphones');
    
    const expectedSubtotal = 79.99;
    const expectedDiscount = calculateDiscount(expectedSubtotal, 10);
    const expectedTax = calculateTax(expectedSubtotal);
    const expectedTotal = calculateGrandTotal(expectedSubtotal, expectedDiscount, expectedTax, getShipping());
    
    expect(await cartPage.getGrandTotal()).toBeCloseTo(expectedTotal, 2);
  });

  test('Discount logic handles case-sensitivity and duplicate codes', async ({ storePage, cartPage }) => {
    await storePage.open();
    await storePage.addProductToCart('Mechanical Keyboard'); // 119.99
    await storePage.openCart();

    // Case sensitivity: lowercase rejected
    await cartPage.applyDiscount('save10');
    await cartPage.verifyDiscountMessage('Invalid code.');

    // Duplicate code bug: apply twice
    await cartPage.applyDiscount('SAVE10');
    await cartPage.verifyDiscountApplied();
    await cartPage.applyDiscount('SAVE10');
    await cartPage.verifyDiscountApplied(); 

    // Assert the discount is strictly 10%, not compounded or doubled
    const expectedSubtotal = 119.99;
    const expectedDiscount = calculateDiscount(expectedSubtotal, 10);
    const expectedTax = calculateTax(expectedSubtotal);
    const expectedTotal = calculateGrandTotal(expectedSubtotal, expectedDiscount, expectedTax, getShipping());
    
    expect(await cartPage.getGrandTotal()).toBeCloseTo(expectedTotal, 2); // Fails, exposing the duplicate discount defect
  });

  test('Checkout boundary inputs and navigation flow', async ({ storePage, cartPage, checkoutPage, confirmationPage }) => {
    await storePage.open();
    await storePage.addProductToCart('1080p Webcam');
    await storePage.openCart();
    await cartPage.proceedToCheckout();

    // Verify Navigation backwards
    await checkoutPage.page.locator('#nav-cart').click();
    await cartPage.verifyLoaded();
    await cartPage.proceedToCheckout();

    // Boundary Inputs: Long strings
    const longName = 'A'.repeat(500);
    const longGift = 'B'.repeat(1000);

    await checkoutPage.fillCheckoutForm(longName, 'valid@test.com', longGift);
    await checkoutPage.placeOrder();

    // Verify confirmation handles large inputs safely
    await confirmationPage.verifyLoaded();
    await confirmationPage.verifyCustomerName(longName);
    await confirmationPage.verifyGiftMessage(longGift);
  });

  test('Checkout prevents empty cart orders', async ({ storePage, cartPage, checkoutPage, confirmationPage }) => {
    await storePage.open();
    await storePage.openCart();
    
    await cartPage.proceedToCheckout();
    await checkoutPage.fillCheckoutForm('Tester', 'test@test.com');
    await checkoutPage.placeOrder();

    await confirmationPage.verifyLoaded();
    // You should not be able to order 0 items
    expect(await confirmationPage.getItemCount()).toBeGreaterThan(0); // Fails, exposing empty order defect
  });

  test('Post-order state clears cart and discounts properly', async ({ storePage, cartPage, checkoutPage, confirmationPage }) => {
    await storePage.open();
    await storePage.addProductToCart('Laptop Stand');
    await storePage.openCart();
    await cartPage.applyDiscount('SAVE10');
    await cartPage.proceedToCheckout();
    await checkoutPage.fillCheckoutForm('User', 'user@test.com');
    await checkoutPage.placeOrder();

    // Confirmation -> Shop
    await confirmationPage.continueShopping();
    
    // Verify Cart cleared
    await storePage.openCart();
    await expect(cartPage.page.getByText('Your cart is empty.')).toBeVisible();

    // Verify discount is cleared for next order
    await cartPage.page.locator('#nav-store').click();
    await storePage.addProductToCart('Laptop Stand');
    await storePage.openCart();
    
    const expectedSubtotal = 34.00;
    const expectedTax = calculateTax(expectedSubtotal);
    const expectedTotal = calculateGrandTotal(expectedSubtotal, 0, expectedTax, getShipping());
    
    // Total should match logic WITHOUT a discount
    expect(await cartPage.getGrandTotal()).toBeCloseTo(expectedTotal, 2); // Fails, exposing discount persistence defect
  });

});
