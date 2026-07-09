# Automation Test Store - Cypress E2E Tests

This repository contains an end-to-end test automation project created with **Cypress** and **TypeScript**.

The tests were prepared for the [Automation Test Store](https://automationteststore.com/) website and cover the most important functionalities of an e-commerce application, such as homepage elements, product categories, product details, search, cart operations and currency change.

## Project purpose

The purpose of this project is to practice automated end-to-end testing and demonstrate basic QA automation skills using Cypress.

The project focuses on:

- writing clear E2E test scenarios,
- testing real user flows,
- organizing selectors and test data,
- using TypeScript interfaces,
- separating test data from test logic,
- improving test readability and maintainability.

## Technologies

The project uses:

- Cypress
- TypeScript
- JavaScript
- Node.js
- npm

## Tested website

The tests are executed against:

```txt
https://automationteststore.com/
```

## Test scope

The project includes tests for the following areas of the website:

### Home page

- verifies that the homepage loads correctly,
- checks the visibility of the logo and main banner,
- adds products to the cart,
- changes the currency and verifies that cart values are updated.

### Product categories

- verifies that selected categories contain products,
- checks whether products have a name, price and image.

### Product details

- opens a product details page,
- changes product quantity,
- adds a product to the cart,
- verifies product description,
- checks review form validation when the captcha code is missing or invalid.

### Search

- searches for a product by name,
- searches for products using a general phrase,
- verifies that search results are displayed correctly.

### Cart

- verifies that product quantity can be changed in the cart,
- verifies that a product can be removed from the cart.

## Project structure

```txt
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

## How to run the project

### 1. Clone the repository

```bash
git clone https://github.com/Krystianh14/Projekt---Cypress.git
```

### 2. Go to the project folder

```bash
cd Projekt---Cypress
```

### 3. Install dependencies

```bash
npm install
```

### 4. Open Cypress Test Runner

```bash
npx cypress open
```

### 5. Run tests in headless mode

```bash
npx cypress run
```

## Test data

Test data is stored in the `fixtures` folder.

This helps keep the tests cleaner and makes it easier to update product names, categories or search phrases without changing the test logic directly.

## Selectors

Selectors are stored in separate files inside the `selectors` folder.

This improves maintainability because page selectors can be updated in one place when the tested website changes.

## TypeScript interfaces

The project uses TypeScript interfaces for test data models, such as products, categories and search data.

This helps improve code readability and provides better type checking during development.

## What I learned

During this project, I practiced:

- creating E2E tests with Cypress,
- writing tests for real e-commerce user flows,
- using fixtures for test data,
- organizing selectors in separate files,
- using TypeScript in test automation,
- structuring a QA automation project,
- verifying UI elements, cart behavior and form validation.
