# 🧪 Cypress QA Framework

> Professional E2E & API Testing Framework with Mochawesome Reporting  
> **Author:** Michel Ange KOUAMÉ | QA Engineer · ISTQB Certified

[![Cypress Tests](https://github.com/YOUR_USERNAME/cypress-qa-project/actions/workflows/cypress-tests.yml/badge.svg)](https://github.com/YOUR_USERNAME/cypress-qa-project/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

## 📋 Overview

A production-ready Cypress testing framework demonstrating:
- **E2E UI tests** on [SauceDemo](https://www.saucedemo.com) (auth, cart, checkout)
- **REST API tests** on [ReqRes](https://reqres.in) (GET, POST, PUT, PATCH, DELETE)
- **Beautiful HTML reporting** with Mochawesome (charts, screenshots, videos)
- **CI/CD pipeline** with GitHub Actions (matrix, parallel jobs, GitHub Pages)

---

## 🏗️ Project Structure

```
cypress-qa-project/
├── cypress/
│   ├── e2e/
│   │   ├── auth/
│   │   │   └── login.cy.js          # 8 login tests (happy path, errors, security)
│   │   ├── cart/
│   │   │   └── cart.cy.js           # 14 cart & checkout tests
│   │   └── api/
│   │       └── api.cy.js            # 16 REST API tests
│   ├── fixtures/
│   │   ├── users.json               # Test users & checkout data
│   │   └── products.json            # Product catalogue
│   ├── support/
│   │   ├── commands.js              # Custom Cypress commands
│   │   └── e2e.js                   # Global hooks & imports
│   └── reports/                     # Generated reports (gitignored)
├── .github/
│   └── workflows/
│       └── cypress-tests.yml        # CI/CD pipeline
├── cypress.config.js                # Cypress + reporter config
├── package.json
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js >= 18
- npm >= 9

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/cypress-qa-project.git
cd cypress-qa-project
npm install
npx cypress install
```

### Run Tests

```bash
# Open Cypress UI (interactive mode)
npm run cy:open

# Run all tests headless
npm run cy:run

# Run specific suites
npm run cy:run:auth
npm run cy:run:cart
npm run cy:run:api

# Run + generate full HTML report
npm run test:full
```

### View Report

```bash
# After running tests
npm run report:merge
npm run report:generate
npm run report:open    # Opens report in browser
```

---

## 📊 Reporting

The framework uses **[Mochawesome](https://github.com/adamgruber/mochawesome)** for rich HTML reports.

Features:
- 📈 Interactive charts (pass/fail rates)
- 📸 Embedded screenshots on failure
- 🎬 Video recordings linked
- 🔍 Test filtering by status
- 📤 CI/CD: auto-published to GitHub Pages on every `main` push

**Live report:** `https://YOUR_USERNAME.github.io/cypress-qa-project/reports/`

---

## ✅ Test Coverage

| Suite | Tests | Coverage |
|-------|-------|----------|
| 🔐 Authentication | 8 | Login, logout, errors, security |
| 🛒 Cart & Checkout | 14 | Add/remove, sorting, full checkout flow |
| 🌐 API (ReqRes) | 16 | CRUD, auth, schema, performance |
| **Total** | **38** | |

---

## 🔧 Custom Commands

```js
cy.loginAsStandardUser()                        // Login with env credentials
cy.login(username, password)                    // Login with custom credentials
cy.addToCart('sauce-labs-backpack')             // Add product to cart
cy.removeFromCart('sauce-labs-backpack')        // Remove product from cart
cy.goToCart()                                   // Navigate to cart
cy.fillCheckout({ firstName, lastName, postalCode })  // Fill checkout form
cy.assertCartCount(3)                           // Assert badge count
```

---

## ⚙️ CI/CD Pipeline

The GitHub Actions pipeline runs on every push/PR:

```
push/PR → Lint → API Tests ──┐
                              ├──► Merge Reports → GitHub Pages
               E2E (matrix) ──┘
```

- **Matrix testing**: auth & cart suites run in parallel
- **Retry**: 2 automatic retries in CI mode
- **Artifacts**: JSON results, screenshots, videos kept 30 days
- **GitHub Pages**: HTML report published automatically on `main`

---

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| [Cypress](https://cypress.io) | Test runner |
| [Mochawesome](https://github.com/adamgruber/mochawesome) | HTML reporter |
| [GitHub Actions](https://github.com/features/actions) | CI/CD |
| [SauceDemo](https://saucedemo.com) | E2E test target |
| [ReqRes](https://reqres.in) | API test target |

---

## 👤 Author

**Michel Ange KOUAMÉ** — QA Engineer · ISTQB Foundation & Agile Certified  
[LinkedIn](https://www.linkedin.com/in/michel-ange-elie-kouame-8255a3b1/)
