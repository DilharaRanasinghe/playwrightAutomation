const { expect } = require('@playwright/test');

class SearchPage {
  constructor(page) {
    this.page = page;
  }

  get searchResults() {
    return this.page.locator('.srp-results .s-item');
  }

  get firstProduct() {
    return this.page.locator('.srp-results .s-item__link').first();
  }

  get searchResultsCount() {
    return this.page.locator('.srp-controls__count-heading');
  }

  async verifySearchPageLoaded() {
  // Method 1: Check URL contains search indication
  await expect(this.page).toHaveURL(/sch|Search/);
  
  // Method 2: Check page title indicates search
  const title = await this.page.title();
  expect(title).toContain('notebook cover');
  
  // Method 3: Look for any product-like elements
  const productElements = await this.page.locator('[class*="item"], [data-testid*="item"]').count();
  expect(productElements).toBeGreaterThan(0);
}

  async getTotalSearchResults() {
    return await this.searchResults.count();
  }

  async getFirstProductTitle() {
    return await this.page.locator('.srp-results .s-item__title').first().textContent();
  }

  async clickFirstProduct() {
    await this.firstProduct.click();
    await this.page.waitForLoadState('networkidle');
  }
}

module.exports = SearchPage;