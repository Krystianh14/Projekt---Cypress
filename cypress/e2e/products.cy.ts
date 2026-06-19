/// <reference types="cypress" />

import { categorySelectors } from "../selectors/category.selectors";
import { productSelectors } from "../selectors/product.selectors";
import { cartSelectors } from "../selectors/cart.selectors";
import { ProductsFixture } from "../interfaces/product";

describe("Testy szczegółów produktu", () => {
  beforeEach(() => {
    cy.clearCartIfNotEmpty();
  });

  it("powinien wejść w szczegóły produktu, zmienić ilość i dodać produkt do koszyka", () => {
    cy.fixture("products").then((data) => {
      const productsData = data as unknown as ProductsFixture;
      const product = productsData.makeupProduct;

      cy.openCategoryPage(product.categoryUrl);
      cy.get(categorySelectors.productName).first().click();

      cy.get(productSelectors.productTitle).should("be.visible").and("not.be.empty");
      cy.get(productSelectors.productPrice).should("be.visible").and("not.be.empty");

      cy.get(productSelectors.quantityInput)
        .clear()
        .type(product.quantity.toString())
        .should("have.value", product.quantity.toString());

      cy.get(productSelectors.addToCartButton).click();

      cy.url().should("include", "checkout/cart");
      cy.get(cartSelectors.cartTable).should("be.visible");

      cy.get(cartSelectors.quantityInput)
        .first()
        .should("have.value", product.quantity.toString());
    });
  });

  it("powinien wyświetlać opis produktu i zablokować dodanie opinii bez kodu z obrazka", () => {
    cy.openCategoryPage("/index.php?rt=product/category&path=36");
    cy.get(categorySelectors.productName).first().click();

    cy.get(productSelectors.productTitle).should("be.visible").and("not.be.empty");
    cy.get(productSelectors.productDescription).should("exist");

    cy.get(productSelectors.productReviewTab).click();
    cy.get(productSelectors.reviewNameInput).type("Test User");
    cy.get(productSelectors.reviewTextInput).type("To jest testowa opinia bez wpisania kodu z obrazka.");
    cy.get(productSelectors.reviewSubmitButton).click();

    cy.get(productSelectors.reviewErrorMessage).should("be.visible");
  });
});
