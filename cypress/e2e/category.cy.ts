/// <reference types="cypress" />

import { categorySelectors } from "../selectors/category.selectors";
import { Category } from "../interfaces/category";

describe("Testy kategorii produktów", () => {
  it("powinien wyświetlać produkty na wybranych stronach kategorii", () => {
    cy.fixture("categories").then((data) => {
      const categories = data as unknown as Category[];

      categories.forEach((category: Category) => {
        cy.openCategoryPage(category.url);

        cy.get(categorySelectors.productList).should("exist");
        cy.get(categorySelectors.productName).should("have.length.greaterThan", 0);
      });
    });
  });

  it("powinien sprawdzić, czy produkty w kategorii Makeup mają nazwę, cenę i obrazek", () => {
    cy.openCategoryPage("/index.php?rt=product/category&path=36");

    cy.get(categorySelectors.productName).should("have.length.greaterThan", 0);

    cy.get(categorySelectors.productName).each(($productName) => {
      cy.wrap($productName)
        .invoke("text")
        .then((nameText) => {
          expect(String(nameText).trim()).not.to.eq("");
        });

      cy.wrap($productName)
        .parents(".col-md-3, .col-md-4, .col-sm-6, .col-xs-12")
        .first()
        .within(() => {
          cy.get(categorySelectors.productPrice)
            .invoke("text")
            .then((priceText) => {
              expect(String(priceText).trim()).not.to.eq("");
            });

          cy.get(categorySelectors.productImage)
            .should("have.attr", "src")
            .then((src) => {
              expect(String(src).trim()).not.to.eq("");
            });
        });
    });
  });
});
