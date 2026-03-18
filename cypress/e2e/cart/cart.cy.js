// ═══════════════════════════════════════════════════════════════════════
// CART — Shopping Cart & Checkout Test Suite
// Target: https://www.saucedemo.com
// ═══════════════════════════════════════════════════════════════════════

describe('🛒 Shopping Cart & Checkout', () => {

  beforeEach(() => {
    cy.loginAsStandardUser()
  })

  // ── Add to Cart ──────────────────────────────────────────────────────
  context('➕ Add to Cart', () => {

    it('should add a single product to cart', () => {
      cy.fixture('products').then(({ backpack }) => {
        cy.addToCart(backpack.id)
        cy.assertCartCount(1)
      })
    })

    it('should add multiple products and update badge', () => {
      cy.fixture('products').then(({ backpack, bikeLight, boltTshirt }) => {
        cy.addToCart(backpack.id)
        cy.addToCart(bikeLight.id)
        cy.addToCart(boltTshirt.id)
        cy.assertCartCount(3)
      })
    })

    it('should change button text to Remove after adding', () => {
      cy.fixture('products').then(({ backpack }) => {
        cy.get(`[data-test="add-to-cart-${backpack.id}"]`).click()
        cy.get(`[data-test="remove-${backpack.id}"]`).should('be.visible')
      })
    })

  })

  // ── Remove from Cart ─────────────────────────────────────────────────
  context('➖ Remove from Cart', () => {

    it('should remove a product and clear badge', () => {
      cy.fixture('products').then(({ backpack }) => {
        cy.addToCart(backpack.id)
        cy.assertCartCount(1)
        cy.removeFromCart(backpack.id)
        cy.assertCartCount(0)
      })
    })

    it('should remove item from cart page', () => {
      cy.fixture('products').then(({ backpack }) => {
        cy.addToCart(backpack.id)
        cy.goToCart()
        cy.get('[data-test="remove-sauce-labs-backpack"]').click()
        cy.get('[data-test="cart-item"]').should('not.exist')
      })
    })

  })

  // ── Cart Contents ────────────────────────────────────────────────────
  context('🧾 Cart Contents', () => {

    it('should display correct products in cart', () => {
      cy.fixture('products').then(({ backpack, bikeLight }) => {
        cy.addToCart(backpack.id)
        cy.addToCart(bikeLight.id)
        cy.goToCart()

        cy.get('[data-test="cart-item"]').should('have.length', 2)
        cy.get('[data-test="inventory-item-name"]')
          .first().should('contain', backpack.name)
      })
    })

    it('should persist cart after navigation', () => {
      cy.fixture('products').then(({ backpack }) => {
        cy.addToCart(backpack.id)
        cy.visit('/inventory.html')
        cy.assertCartCount(1)
      })
    })

  })

  // ── Product Sorting ──────────────────────────────────────────────────
  context('🔀 Product Sorting', () => {

    it('should sort products A to Z', () => {
      cy.get('[data-test="product-sort-container"]').select('az')
      cy.get('[data-test="inventory-item-name"]').first()
        .should('contain', 'Sauce Labs Backpack')
    })

    it('should sort products Z to A', () => {
      cy.get('[data-test="product-sort-container"]').select('za')
      cy.get('[data-test="inventory-item-name"]').first()
        .should('contain', 'Test.allTheThings() T-Shirt')
    })

    it('should sort products by price low to high', () => {
      cy.get('[data-test="product-sort-container"]').select('lohi')
      cy.get('[data-test="inventory-item-price"]').then(($prices) => {
        const prices = [...$prices].map(el => parseFloat(el.innerText.replace('$', '')))
        const sorted = [...prices].sort((a, b) => a - b)
        expect(prices).to.deep.equal(sorted)
      })
    })

    it('should sort products by price high to low', () => {
      cy.get('[data-test="product-sort-container"]').select('hilo')
      cy.get('[data-test="inventory-item-price"]').then(($prices) => {
        const prices = [...$prices].map(el => parseFloat(el.innerText.replace('$', '')))
        const sorted = [...prices].sort((a, b) => b - a)
        expect(prices).to.deep.equal(sorted)
      })
    })

  })

  // ── Checkout Flow ────────────────────────────────────────────────────
  context('💳 Checkout Flow', () => {

    it('should complete full checkout successfully', () => {
      cy.fixture('products').then(({ backpack }) => {
        cy.fixture('users').then(({ checkoutInfo }) => {
          cy.addToCart(backpack.id)
          cy.goToCart()
          cy.get('[data-test="checkout"]').click()
          cy.url().should('include', '/checkout-step-one.html')

          cy.fillCheckout(checkoutInfo)
          cy.url().should('include', '/checkout-step-two.html')

          cy.get('[data-test="finish"]').click()
          cy.url().should('include', '/checkout-complete.html')
          cy.get('[data-test="complete-header"]')
            .should('contain', 'Thank you for your order!')
        })
      })
    })

    it('should block checkout when first name is empty', () => {
      cy.fixture('products').then(({ backpack }) => {
        cy.addToCart(backpack.id)
        cy.goToCart()
        cy.get('[data-test="checkout"]').click()
        cy.get('[data-test="continue"]').click()
        cy.get('[data-test="error"]')
          .should('be.visible')
          .and('contain', 'First Name is required')
      })
    })

    it('should allow cancelling checkout and return to cart', () => {
      cy.fixture('products').then(({ backpack }) => {
        cy.addToCart(backpack.id)
        cy.goToCart()
        cy.get('[data-test="checkout"]').click()
        cy.get('[data-test="cancel"]').click()
        cy.url().should('include', '/cart.html')
      })
    })

    it('should show correct item price and total in overview', () => {
      cy.fixture('products').then(({ backpack }) => {
        cy.fixture('users').then(({ checkoutInfo }) => {
          cy.addToCart(backpack.id)
          cy.goToCart()
          cy.get('[data-test="checkout"]').click()
          cy.fillCheckout(checkoutInfo)

          cy.get('[data-test="subtotal-label"]')
            .should('contain', '29.99')
          cy.get('[data-test="tax-label"]').should('be.visible')
          cy.get('[data-test="total-label"]').should('be.visible')
        })
      })
    })

  })

})
