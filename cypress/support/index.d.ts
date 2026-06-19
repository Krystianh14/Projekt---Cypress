/// <reference types="cypress" />

declare global {
  namespace Cypress {
    interface Chainable {
      openCategoryPage(categoryUrl: string): Chainable<void>;
      openMakeupCategory(): Chainable<void>;
      searchProduct(phrase: string): Chainable<void>;
      clearCartIfNotEmpty(): Chainable<void>;
    }
  }
}

export {};
