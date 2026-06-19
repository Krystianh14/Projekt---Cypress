/// <reference types="cypress" />

import { categorySelectors } from "../selectors/category.selectors";
import { cartSelectors } from "../selectors/cart.selectors";

describe("Testy koszyka", () => {
  beforeEach(() => {
    cy.clearCartIfNotEmpty();
  });

  it("powinien edytować ilość produktu w koszyku i usunąć produkt", () => {
    cy.openMakeupCategory();
    cy.get(categorySelectors.addToCartButton).first().click();

    cy.visit("/index.php?rt=checkout/cart");

    cy.get(cartSelectors.cartTable).should("be.visible");
    cy.get(cartSelectors.cartRows).should("have.length.greaterThan", 0);

    cy.get(cartSelectors.quantityInput)
      .first()
      .clear()
      .type("2")
      .should("have.value", "2");

    cy.get(cartSelectors.updateButton).click();
    cy.get(cartSelectors.quantityInput).first().should("have.value", "2");

    cy.get(cartSelectors.removeButton).first().click();
    cy.get("body").should("contain.text", "Your shopping cart is empty");
  });
});
