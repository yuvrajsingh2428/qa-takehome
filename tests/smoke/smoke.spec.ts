import { test, expect } from '../../fixtures/testFixtures';

test.describe('Smoke Suite - Critical Flows', () => {

  test('Application loads and displays products', async ({ storePage }) => {
    // Arrange & Act
    await storePage.open();
    
    // Assert
    const productCount = await storePage.getProductCount();
    expect(productCount).toBeGreaterThan(0);
  });

  test('User can add products to cart and view them', async ({ storePage, cartPage }) => {
    // Arrange
    const productName = 'Wireless Headphones';
    await storePage.open();
    
    // Act
    await storePage.addProductToCart(productName);
    
    // Assert
    // Verify badge updates correctly
    await expect(storePage.page.locator('#cart-badge')).toHaveText('1');

    // Verify cart page displays selected product
    await storePage.openCart();
    await cartPage.verifyLoaded();
    await cartPage.verifyItemPresent(productName);
  });

  test('User can complete a valid checkout', async ({ storePage, cartPage, checkoutPage, confirmationPage }) => {
    // Arrange: Setup cart state
    await storePage.open();
    await storePage.addProductToCart('Laptop Stand');
    await storePage.openCart();
    
    // Act: Proceed to checkout
    await cartPage.proceedToCheckout();
    await checkoutPage.verifyLoaded();
    
    // Act: Complete valid checkout
    await checkoutPage.fillCheckoutForm('Smoke Tester', 'smoke@test.com');
    await checkoutPage.placeOrder();

    // Assert: Confirmation is displayed
    await confirmationPage.verifyLoaded();
    await confirmationPage.verifyCustomerName('Smoke Tester');
  });

});
