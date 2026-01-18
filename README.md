# Installation & Running Tests 

1. Initialize the project:
# 1. Clone and navigate to project
git clone <repository-url>
cd ebay-playwright-framework

# 2. Install dependencies
npm install

# 3. Install Playwright browsers
npx playwright install chromium
# Optional: Install all browsers
npx playwright install

2. Run tests:
# Run all tests
npx playwright test

# Run specific test file
npx playwright test tests/ebay-search.spec.js
//or else you can save the test as test.only to run the specific test case

# Run tests in headed mode (visible browser)
npx playwright test --headed

# Run with trace
npx playwright test --trace on

# Generate report
npx playwright show-report

# Development
1. Adding New Tests
Create new page object in pages/ directory

Add test data in fixtures/testData.js

Create test spec in tests/ directory

Run tests to verify functionality