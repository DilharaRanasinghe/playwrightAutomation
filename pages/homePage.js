const { expect } = require('@playwright/test');

class HomePage {
  constructor(page) {
    this.page = page;
  }

  // ====================
  // LOCATORS - HOME PAGE
  // ====================
  get searchBox() {
    return this.page.locator('#gh-ac');
  }

  get searchButton() {
    return this.page.locator('#gh-btn');
  }

  // ====================
  // METHODS - HOME PAGE
  // ====================
  async navigateToHomePage() {
    await this.page.goto('/');
    // Use domcontentloaded instead of networkidle for eBay
    await this.page.waitForLoadState('domcontentloaded');
    
    // Add a short wait for page to stabilize
    await this.page.waitForTimeout(2000);
  }

  async searchForProduct(productName) {
    await this.searchBox.fill(productName);
    await this.searchBox.press('Enter');
    // Use domcontentloaded for search results too
    await this.page.waitForLoadState('domcontentloaded');
  }
}

module.exports = HomePage;