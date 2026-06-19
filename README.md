# Projekt Cypress - Automation Test Store

Projekt zawiera automatyczne testy end-to-end przygotowane w Cypress oraz TypeScript dla strony:

https://automationteststore.com

Celem projektu jest sprawdzenie podstawowych funkcjonalności sklepu internetowego, takich jak strona główna, kategorie produktów, wyszukiwarka, szczegóły produktu, koszyk oraz zmiana waluty.

## Technologie

W projekcie wykorzystano:

- Cypress
- TypeScript
- Node.js
- npm

## Zakres testów

Projekt zawiera testy dla następujących obszarów strony:

### Home

- sprawdzenie poprawnego załadowania strony głównej,
- sprawdzenie widoczności logo oraz banera,
- dodanie produktów do koszyka,
- zmiana waluty i sprawdzenie, czy wartość koszyka ulega zmianie.

### Category

- sprawdzenie, czy wybrane kategorie zawierają produkty,
- sprawdzenie, czy produkty w kategorii posiadają nazwę, cenę oraz obrazek.

### Products

- wejście w szczegóły produktu,
- zmiana ilości produktu i dodanie go do koszyka,
- sprawdzenie opisu produktu,
- sprawdzenie walidacji dodawania opinii bez poprawnego kodu z obrazka.

### Search

- wyszukiwanie produktu po nazwie,
- wyszukiwanie produktu po ogólnej frazie.

### Cart

- sprawdzenie możliwości zmiany ilości produktu w koszyku,
- sprawdzenie możliwości usunięcia produktu z koszyka.

## Struktura projektu

```text
cypress/
├── e2e/
│   ├── cart.cy.ts
│   ├── category.cy.ts
│   ├── home.cy.ts
│   ├── products.cy.ts
│   └── search.cy.ts
│
├── fixtures/
│   ├── categories.json
│   ├── products.json
│   └── searchData.json
│
├── interfaces/
│   ├── category.ts
│   ├── product.ts
│   └── search.ts
│
├── selectors/
│   ├── cart.selectors.ts
│   ├── category.selectors.ts
│   ├── home.selectors.ts
│   ├── products.selectors.ts
│   └── search.selectors.ts
│
└── support/
    ├── commands.ts
    ├── e2e.ts
    └── index.d.ts
```
