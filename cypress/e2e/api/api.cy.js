// ═══════════════════════════════════════════════════════════════════════
// API — REST API Test Suite
// Target: https://reqres.in (public mock API)
// ═══════════════════════════════════════════════════════════════════════

const API = Cypress.env('API_BASE') // https://reqres.in/api

describe('🌐 API Tests — ReqRes REST API', () => {

  // ── GET Requests ─────────────────────────────────────────────────────
  context('📥 GET — Users', () => {

    it('should return list of users with status 200', () => {
      cy.request('GET', `${API}/users?page=1`).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('data')
        expect(response.body.data).to.be.an('array').and.not.be.empty
        expect(response.body).to.have.property('total')
        expect(response.body).to.have.property('page', 1)
      })
    })

    it('should return a single user by ID', () => {
      cy.request('GET', `${API}/users/2`).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body.data).to.include({ id: 2 })
        expect(response.body.data).to.have.property('email')
        expect(response.body.data).to.have.property('first_name')
        expect(response.body.data).to.have.property('last_name')
      })
    })

    it('should return 404 for non-existent user', () => {
      cy.request({
        method: 'GET',
        url: `${API}/users/9999`,
        failOnStatusCode: false,
      }).then((response) => {
        expect(response.status).to.eq(404)
        expect(response.body).to.deep.equal({})
      })
    })

    it('should validate JSON schema of user response', () => {
      cy.request('GET', `${API}/users/1`).then((response) => {
        const user = response.body.data
        expect(user).to.have.all.keys('id', 'email', 'first_name', 'last_name', 'avatar')
        expect(user.id).to.be.a('number')
        expect(user.email).to.be.a('string').and.include('@')
        expect(user.avatar).to.be.a('string').and.include('https://')
      })
    })

    it('should support pagination', () => {
      cy.request('GET', `${API}/users?page=2`).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body.page).to.eq(2)
        expect(response.body.data).to.have.length.greaterThan(0)
      })
    })

  })

  // ── POST Requests ────────────────────────────────────────────────────
  context('📤 POST — Create & Auth', () => {

    it('should create a new user with status 201', () => {
      const newUser = { name: 'Michel Ange', job: 'QA Engineer' }

      cy.request('POST', `${API}/users`, newUser).then((response) => {
        expect(response.status).to.eq(201)
        expect(response.body).to.have.property('name', newUser.name)
        expect(response.body).to.have.property('job', newUser.job)
        expect(response.body).to.have.property('id')
        expect(response.body).to.have.property('createdAt')
      })
    })

    it('should register successfully with valid credentials', () => {
      const payload = { email: 'eve.holt@reqres.in', password: 'pistol' }

      cy.request('POST', `${API}/register`, payload).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('token')
        expect(response.body.token).to.be.a('string').and.not.be.empty
      })
    })

    it('should return 400 when register without password', () => {
      cy.request({
        method: 'POST',
        url: `${API}/register`,
        body: { email: 'sydney@fife.com' },
        failOnStatusCode: false,
      }).then((response) => {
        expect(response.status).to.eq(400)
        expect(response.body).to.have.property('error', 'Missing password')
      })
    })

    it('should login and return a token', () => {
      const payload = { email: 'eve.holt@reqres.in', password: 'cityslicka' }

      cy.request('POST', `${API}/login`, payload).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('token')
      })
    })

    it('should return 400 for login without credentials', () => {
      cy.request({
        method: 'POST',
        url: `${API}/login`,
        body: { email: 'peter@klaven.com' },
        failOnStatusCode: false,
      }).then((response) => {
        expect(response.status).to.eq(400)
        expect(response.body).to.have.property('error', 'Missing password')
      })
    })

  })

  // ── PUT / PATCH ──────────────────────────────────────────────────────
  context('✏️ PUT / PATCH — Update', () => {

    it('should update a user with PUT and return 200', () => {
      const payload = { name: 'Michel Ange KOUAME', job: 'QA Lead' }

      cy.request('PUT', `${API}/users/2`, payload).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('name', payload.name)
        expect(response.body).to.have.property('job', payload.job)
        expect(response.body).to.have.property('updatedAt')
      })
    })

    it('should partially update a user with PATCH', () => {
      cy.request('PATCH', `${API}/users/2`, { job: 'QA Architect' }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('job', 'QA Architect')
        expect(response.body).to.have.property('updatedAt')
      })
    })

  })

  // ── DELETE ───────────────────────────────────────────────────────────
  context('🗑️ DELETE', () => {

    it('should delete a user and return 204', () => {
      cy.request('DELETE', `${API}/users/2`).then((response) => {
        expect(response.status).to.eq(204)
        expect(response.body).to.be.empty
      })
    })

  })

  // ── Performance ──────────────────────────────────────────────────────
  context('⚡ Response Time', () => {

    it('GET /users should respond in under 2000ms', () => {
      cy.request('GET', `${API}/users`).then((response) => {
        expect(response.duration).to.be.lessThan(2000)
      })
    })

    it('POST /users should respond in under 2000ms', () => {
      cy.request('POST', `${API}/users`, { name: 'Test', job: 'Tester' }).then((response) => {
        expect(response.duration).to.be.lessThan(2000)
      })
    })

  })

})
