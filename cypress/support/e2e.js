// ── Global imports ────────────────────────────────────────────────────────
import 'cypress-mochawesome-reporter/register'
import './commands'

// ── Global hooks ─────────────────────────────────────────────────────────
beforeEach(() => {
  cy.clearCookies()
  cy.clearLocalStorage()
})

Cypress.on('uncaught:exception', (err) => {
  console.warn('Uncaught exception:', err.message)
  return false
})
