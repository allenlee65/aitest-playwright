import { test } from '@playwright/test';
import { ProductsPage } from '../../pages/ProductsPage';
import { ProductDetailPage } from '../../pages/ProductDetailPage';
import { CartPage } from '../../pages/CartPage';

test.describe('Cart and Checkout', () => {
  test('@smoke add to cart and verify', async ({ page }) => {
    const products = new ProductsPage(page);
    const details = new ProductDetailPage(page);
    const cart = new CartPage(page);
    await products.open();
    await products.openFirstProductDetails();
    await details.addToCart(1);
    await cart.open();
    await cart.verifyItems();
  });
});
