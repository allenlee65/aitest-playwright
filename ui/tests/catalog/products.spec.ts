import { test, expect } from '@playwright/test';
import { ProductsPage } from '../../pages/ProductsPage';
import { ProductDetailPage } from '../../pages/ProductDetailPage';

test.describe('Catalog - Products', () => {
  test('@smoke view all products and product details', async ({ page }) => {
    const products = new ProductsPage(page);
    const details = new ProductDetailPage(page);
    await products.open();
    await expect(page.getByRole('heading', { name: /all products/i })).toBeVisible();
    await products.openFirstProductDetails();
    await details.verifyDetails();
  });

  test('@smoke search products', async ({ page }) => {
    const products = new ProductsPage(page);
    await products.open();
    await products.search('Dress');
    await expect(page.getByText(/searched products/i)).toBeVisible();
  });
});
