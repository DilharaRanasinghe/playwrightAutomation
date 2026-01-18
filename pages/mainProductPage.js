const { expect } = require('@playwright/test');

class ProductPage {
  constructor(page) {
    this.page = page;
  }

  get productTitle() {
    return this.page.locator('.x-item-title__mainTitle');
  }

  get productPrice() {
    return this.page.locator('.x-price-primary');
  }

  get relatedItemsSection() {
    return this.page.locator('.vi-related');
  }

  get relatedItems() {
    return this.page.locator('.vi-related .s-item');
  }

  get sponsoredRelatedItems() {
    return this.page.locator('.vi-related .s-item:has(.s-item__ads)');
  }

  async verifyProductPageLoaded() {
    await expect(this.productTitle).toBeVisible({ timeout: 10000 });
    await expect(this.productPrice).toBeVisible();
  }

  async getProductTitleText() {
    return await this.productTitle.textContent();
  }

  async getProductPriceText() {
    return await this.productPrice.textContent();
  }

  async getRelatedItemsCount() {
    return await this.relatedItems.count();
  }

  async getSponsoredItemsCount() {
    return await this.sponsoredRelatedItems.count();
  }

  async getRelatedItemText(index) {
    return await this.relatedItems.nth(index).textContent();
  }
}

module.exports = ProductPage;