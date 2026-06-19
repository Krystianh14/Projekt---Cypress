/// <reference types="cypress" />

import { searchSelectors } from "../selectors/search.selectors";
import { SearchData } from "../interfaces/search";

describe("Testy wyszukiwarki", () => {
  it("powinien wyszukać produkt po konkretnej nazwie", () => {
    cy.fixture("searchData").then((data) => {
      const searchData = data as unknown as SearchData;

      cy.visit("/");
      cy.searchProduct(searchData.productName);

      cy.get(searchSelectors.productName).should("have.length.greaterThan", 0);

      cy.get(searchSelectors.productName)
        .first()
        .invoke("text")
        .then((text) => {
          expect(String(text).trim()).not.to.eq("");
        });
    });
  });

  it("powinien wyszukać produkty po ogólnej frazie", () => {
    cy.fixture("searchData").then((data) => {
      const searchData = data as unknown as SearchData;

      cy.visit("/");
      cy.searchProduct(searchData.generalPhrase);

      cy.get(searchSelectors.productName).should("have.length.greaterThan", 0);

      cy.get(searchSelectors.productName).each(($productName) => {
        cy.wrap($productName)
          .invoke("text")
          .then((text) => {
            expect(String(text).trim()).not.to.eq("");
          });
      });
    });
  });
});
