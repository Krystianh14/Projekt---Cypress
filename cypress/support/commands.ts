import { searchSelectors } from "../selectors/search.selectors";
import { cartSelectors } from "../selectors/cart.selectors";

Cypress.Commands.add("openCategoryPage", (categoryUrl: string) => {
  cy.visit(categoryUrl);
});

Cypress.Commands.add("openMakeupCategory", () => {
  cy.visit("/index.php?rt=product/category&path=43");
});

Cypress.Commands.add("searchProduct", (phrase: string) => {
  cy.get(searchSelectors.searchInput).clear().type(phrase);
  cy.get(searchSelectors.searchButton).click();
});

Cypress.Commands.add("clearCartIfNotEmpty", () => {
  cy.visit("/index.php?rt=checkout/cart");

  cy.get("body").then(($body: JQuery<HTMLElement>) => {
    const removeButtons = $body.find(cartSelectors.removeButton);

    if (removeButtons.length > 0) {
      cy.get(cartSelectors.removeButton).each(($button) => {
        cy.wrap($button).click();
      });
    }
  });
});
