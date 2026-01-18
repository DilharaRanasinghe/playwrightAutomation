class Navigations {
  constructor(page) {
    this.page = page;
  }

  // ====================
  // COMMON NAVIGATION METHODS
  // ====================
  async waitForNavigation() {
    await this.page.waitForLoadState('networkidle');
  }

  async goBack() {
    await this.page.goBack();
    await this.waitForNavigation();
    console.log("✓ Navigated back");
  }

  async goForward() {
    await this.page.goForward();
    await this.waitForNavigation();
    console.log("✓ Navigated forward");
  }

  async refreshPage() {
    await this.page.reload();
    await this.waitForNavigation();
    console.log("✓ Page refreshed");
  }

  async getCurrentUrl() {
    return this.page.url();
  }

  async verifyUrlContains(text) {
    const url = await this.getCurrentUrl();
    expect(url).toContain(text);
    console.log(`✓ URL contains '${text}'`);
  }

  async takeFullPageScreenshot(name) {
    await this.page.screenshot({
      path: `test-results/screenshots/${name}-${Date.now()}.png`,
      fullPage: true
    });
  }

  async waitForTimeout(ms) {
    await this.page.waitForTimeout(ms);
  }

  async handleDialog(accept = true, promptText = '') {
    this.page.on('dialog', async dialog => {
      if (accept) {
        if (promptText) {
          await dialog.accept(promptText);
        } else {
          await dialog.accept();
        }
      } else {
        await dialog.dismiss();
      }
      console.log(`✓ Dialog handled: ${dialog.type()}`);
    });
  }
}

module.exports = Navigations;