// ═══════════════════════════════════════════════════════════
// CUSTOM COMMANDS
// ═══════════════════════════════════════════════════════════

/**
 * Login command - navigates to login page and authenticates
 * @param {string} username
 * @param {string} password
 */
Cypress.Commands.add('login', (username, password) => {
  cy.visit('/')
  cy.get('[data-test="username"]').type(username)
  cy.get('[data-test="password"]').type(password)
  cy.get('[data-test="login-button"]').click()
  cy.url().should('include', '/inventory.html')
})

/**
 * Login as standard user using env variables
 */
Cypress.Commands.add('loginAsStandardUser', () => {
  cy.login(Cypress.env('VALID_USER'), Cypress.env('VALID_PASSWORD'))
})

/**
 * Add a product to cart by its data-test id
 * @param {string} productId  e.g. 'sauce-labs-backpack'
 */
Cypress.Commands.add('addToCart', (productId) => {
  cy.get(`[data-test="add-to-cart-${productId}"]`).click()
})

/**
 * Remove a product from cart by its data-test id
 * @param {string} productId
 */
Cypress.Commands.add('removeFromCart', (productId) => {
  cy.get(`[data-test="remove-${productId}"]`).click()
})

/**
 * Navigate to cart page
 */
Cypress.Commands.add('goToCart', () => {
  cy.get('[data-test="shopping-cart-link"]').click()
  cy.url().should('include', '/cart.html')
})

/**
 * Complete the checkout with user details
 * @param {Object} info { firstName, lastName, postalCode }
 */
Cypress.Commands.add('fillCheckout', ({ firstName, lastName, postalCode }) => {
  cy.get('[data-test="firstName"]').type(firstName)
  cy.get('[data-test="lastName"]').type(lastName)
  cy.get('[data-test="postalCode"]').type(postalCode)
  cy.get('[data-test="continue"]').click()
})

/**
 * Assert cart badge count
 * @param {number} count
 */
Cypress.Commands.add('assertCartCount', (count) => {
  if (count === 0) {
    cy.get('[data-test="shopping-cart-badge"]').should('not.exist')
  } else {
    cy.get('[data-test="shopping-cart-badge"]').should('have.text', String(count))
  }
})
