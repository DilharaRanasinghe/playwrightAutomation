const { test, expect } = require('@playwright/test');
const HomePage = require('../pages/homePage');
const SearchPage = require('../pages/ebaySearchPage');
const ProductPage = require('../pages/mainProductPage');

test('Complete E2E: Search product and verify related sponsored items', async ({ page }) => {
  // Initialize Page Objects
  const homePage = new HomePage(page);
  const searchPage = new SearchPage(page);
  const productPage = new ProductPage(page);
  
  // ============================================
  // STEP 1: Navigate to eBay Home Page
  // ============================================
  await homePage.navigateToHomePage();
  await expect(page).toHaveTitle(/eBay/);
  await expect(homePage.searchBox).toBeVisible({ timeout: 10000 });
  
  // ============================================
  // STEP 2: Search for "notebook cover"
  // ============================================
  const searchTerm = "notebook cover";
  await homePage.searchForProduct(searchTerm);
  await searchPage.verifySearchPageLoaded();
  
  const totalResults = await searchPage.getTotalSearchResults();
  expect(totalResults).toBeGreaterThan(0);
  
  // ============================================
  // STEP 3: Click on First Product
  // ============================================
  await searchPage.clickFirstProduct();
  
  // ============================================
  // STEP 4: Verify Product Page Loaded
  // ============================================
  await productPage.verifyProductPageLoaded();
  await expect(page).not.toHaveTitle(/Search results/);
  
  // ============================================
  // STEP 5: Verify Related Items Section
  // ============================================
  await expect(productPage.relatedItemsSection).toBeVisible({ timeout: 5000 });
  const relatedItemsCount = await productPage.getRelatedItemsCount();
  expect(relatedItemsCount).toBeGreaterThan(0);
  
  // ============================================
  // STEP 6: Verify Sponsored Items in Related Section
  // ============================================
  const sponsoredCount = await productPage.getSponsoredItemsCount();
  expect(sponsoredCount).toBeGreaterThan(0);
  
  // ============================================
  // STEP 7: Verify Sponsored Items are Visible
  // ============================================
  const firstSponsoredItem = productPage.sponsoredRelatedItems.first();
  await expect(firstSponsoredItem).toBeVisible();
  
  // ============================================
  // STEP 8: Verify Sponsored Items Contain Expected Content
  // ============================================
  const sponsoredText = await firstSponsoredItem.textContent();
  expect(sponsoredText.length).toBeGreaterThan(10);
  expect(sponsoredText).toMatch(/\$/); // Should contain price symbol
  
  // ============================================
  // STEP 9: Take Final Screenshot as Proof
  // ============================================
  await page.screenshot({ 
    path: 'test-results/e2e-complete-verification.png',
    fullPage: true 
  });
});

//**Note:** This test may show "Pardon Our Interruption..." because eBay blocked the automated request.
