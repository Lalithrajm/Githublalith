import { test , expect } from '@playwright/test';

test.only('Myntra website test', async ({ page }) => {
  // Navigate to the Myntra website
  await page.goto('https://www.myntra.com/');

  // Verify that the homepage loads successfully
  await expect(page).toHaveTitle(/Myntra/);

  // Click on the Kids category
  await page.click('text=Kids');

  // Verify that the Kids category page loads successfully
  await expect(page).toHaveURL(/kids/);

  // Click on the T-shirts subcategory
  await page.click('a[href="/boy-tshirts"]');

  // Verify that the T-shirts subcategory page loads successfully
  await expect(page).toHaveURL(/tshirts/);


  // Number of products displayed
  const products = await locator.all('//li[@class="product-base"]');
  await page.waitForSelector('//li[@class="product-base"]');
  console.log(`Number of products displayed: ${products.length}`);

  // Discounted price for all the products
  const discountedPrices = await locator.all('.product-discountedPrice', elements => elements.map(el => el.textContent));
  console.log('Discounted prices for all products:', discountedPrices);

  // Print the number minimum discounted price
  const minDiscountedPrice = Math.min(...discountedPrices.map(price => parseFloat(price.replace(/[^0-9.-]+/g,""))));
  console.log(`Minimum discounted price: ${minDiscountedPrice}`);

  // find the minimum price product name
const minPriceProductName = await page
  .locator('//li[@class="product-base"]//descendant::span[@class="product-discountedPrice" and text() = "188"]//ancestor::li[@class="product-base"]//descendant::h3')
  .locator('..')
  .locator('.product-product')
  .textContent();

console.log(`Product with minimum discounted price: ${minPriceProductName}`);

});