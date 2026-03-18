// ═══════════════════════════════════════════════════════════════════════
// AUTH — Login Test Suite
// Target: https://www.saucedemo.com
// ═══════════════════════════════════════════════════════════════════════

describe('🔐 Authentication', () => {

  beforeEach(() => {
    cy.visit('/')
  })

  // ── Happy Path ───────────────────────────────────────────────────────
  context('✅ Happy Path', () => {

    it('should login successfully with valid credentials', () => {
      cy.fixture('users').then(({ validUser }) => {
        cy.get('[data-test="username"]').type(validUser.username)
        cy.get('[data-test="password"]').type(validUser.password)
        cy.get('[data-test="login-button"]').click()

        cy.url().should('include', '/inventory.html')
        cy.get('[data-test="inventory-list"]').should('be.visible')
        cy.get('.app_logo').should('contain', 'Swag Labs')
      })
    })

    it('should display the inventory page after login', () => {
      cy.loginAsStandardUser()
      cy.get('[data-test="inventory-item"]').should('have.length', 6)
      cy.get('[data-test="product-sort-container"]').should('be.visible')
    })

    it('should logout successfully', () => {
      cy.loginAsStandardUser()
      cy.get('#react-burger-menu-btn').click()
      cy.get('[data-test="logout-sidebar-link"]').should('be.visible').click()
      cy.url().should('eq', Cypress.config('baseUrl') + '/')
      cy.get('[data-test="login-button"]').should('be.visible')
    })

  })

  // ── Error Cases ──────────────────────────────────────────────────────
  context('❌ Error Cases', () => {

    it('should show error with wrong credentials', () => {
      cy.fixture('users').then(({ invalidUser }) => {
        cy.get('[data-test="username"]').type(invalidUser.username)
        cy.get('[data-test="password"]').type(invalidUser.password)
        cy.get('[data-test="login-button"]').click()

        cy.get('[data-test="error"]')
          .should('be.visible')
          .and('contain', 'Username and password do not match')
      })
    })

    it('should show error when username is empty', () => {
      cy.get('[data-test="login-button"]').click()
      cy.get('[data-test="error"]')
        .should('be.visible')
        .and('contain', 'Username is required')
    })

    it('should show error when password is empty', () => {
      cy.get('[data-test="username"]').type('standard_user')
      cy.get('[data-test="login-button"]').click()
      cy.get('[data-test="error"]')
        .should('be.visible')
        .and('contain', 'Password is required')
    })

    it('should block locked out user', () => {
      cy.fixture('users').then(({ lockedUser }) => {
        cy.get('[data-test="username"]').type(lockedUser.username)
        cy.get('[data-test="password"]').type(lockedUser.password)
        cy.get('[data-test="login-button"]').click()

        cy.get('[data-test="error"]')
          .should('be.visible')
          .and('contain', 'Sorry, this user has been locked out')
      })
    })

    it('should clear error message when X button is clicked', () => {
      cy.get('[data-test="login-button"]').click()
      cy.get('[data-test="error"]').should('be.visible')
      cy.get('.error-button').click()
      cy.get('[data-test="error"]').should('not.exist')
    })

  })

  // ── Security & Edge Cases ────────────────────────────────────────────
  context('🛡️ Security & Edge Cases', () => {

    it('should not login with SQL injection attempt', () => {
      cy.get('[data-test="username"]').type("' OR '1'='1")
      cy.get('[data-test="password"]').type("' OR '1'='1")
      cy.get('[data-test="login-button"]').click()
      cy.url().should('not.include', '/inventory.html')
      cy.get('[data-test="error"]').should('be.visible')
    })

    it('password field should be masked', () => {
      cy.get('[data-test="password"]')
        .should('have.attr', 'type', 'password')
    })

    it('should redirect unauthenticated user from inventory to login', () => {
      cy.visit('/inventory.html')
      cy.url().should('not.include', '/inventory.html')
    })

  })

})
