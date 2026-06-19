/// <reference types="cypress" />

import { homeSelectors } from "../selectors/home.selectors";

describe("Testy strony głównej", () => {
  it("powinien poprawnie załadować stronę główną oraz wyświetlić logo i baner", () => {
    cy.visit("/");

    cy.get(homeSelectors.logo)
      .should("be.visible")
      .and("have.attr", "src")
      .and("not.be.empty");

    cy.get(homeSelectors.visibleBannerImage)
      .should("have.length.greaterThan", 0)
      .first()
      .should("be.visible")
      .and("have.attr", "src")
      .and("not.be.empty");
  });

  it("powinien zmienić wartość koszyka po zmianie waluty", () => {
    cy.clearCartIfNotEmpty();

    cy.visit("/");
    cy.get(homeSelectors.productCartButton).eq(0).click();

    cy.visit("/");
    cy.get(homeSelectors.productCartButton).eq(1).click();

    cy.visit("/");
    cy.get(homeSelectors.productCartButton).eq(2).click();

    cy.visit("/index.php?rt=checkout/cart");

    cy.get(homeSelectors.cartTotal)
      .should("exist")
      .invoke("text")
      .then((totalBeforeCurrencyChange) => {
        const firstTotal = String(totalBeforeCurrencyChange).trim();

        cy.visit("/");
        cy.get(homeSelectors.currencyDropdown).click();
        cy.get(homeSelectors.currencyOption).contains("€ Euro").click({ force: true });

        cy.visit("/index.php?rt=checkout/cart");

        cy.get(homeSelectors.cartTotal)
          .should("exist")
          .invoke("text")
          .then((totalAfterCurrencyChange) => {
            const secondTotal = String(totalAfterCurrencyChange).trim();
            expect(secondTotal).not.to.eq(firstTotal);
          });
      });
  });
});
