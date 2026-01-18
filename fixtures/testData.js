module.exports = {
  // Search related test data
  search: {
    product: "notebook cover leather",
    minExpectedResults: 10,
    searchTerms: ["notebook", "cover", "leather", "laptop"],
    categories: ["Computers", "Electronics", "Office"]
  },
  
  // Timeouts
  timeouts: {
    short: 5000,
    medium: 10000,
    long: 30000
  },
  
  // URLs
  urls: {
    home: "https://www.ebay.com",
  },
  
  // Verification texts
  verification: {
    seeAllText: "See all",
    sponsoredText: "Sponsored",
    relatedItemsText: "Related items"
  }
};