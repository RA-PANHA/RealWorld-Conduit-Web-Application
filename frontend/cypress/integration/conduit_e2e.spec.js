describe('Conduit UI Automation E2E Tests', () => {
  const timestamp = Date.now()
  const username = `e2e_user_${timestamp}`
  const email = `e2e_user_${timestamp}@mail.com`
  const password = 'password123'

  it('Flow 1: User Registration & Session Validation (Happy Path)', () => {
    // ─── ACT ─────────────────────────────────────────────────────────
    cy.visit('/register')

    // Fill out registration details
    cy.get('input[placeholder="Your Name"]').type(username)
    cy.get('input[type="email"]').type(email)
    cy.get('input[type="password"]').type(password)
    
    // Click submit
    cy.get('button').contains('Sign up').click()

    // ─── ASSERT ──────────────────────────────────────────────────────
    // Check that we are logged in and the nav bar contains the username and core actions
    cy.get('.navbar', { timeout: 6000 }).should('contain', username)
    cy.get('.navbar').should('contain', 'Home')
    cy.get('.navbar').should('contain', 'New Post')
  })

  it('Flow 2: Create & Publish Article Flow (Happy Path)', () => {
    const articleTitle = `E2E Article Title ${timestamp}`
    const articleDesc = 'Writing high-quality end-to-end tests'
    const articleBody = 'This article was published automatically by Cypress E2E scripts.'

    // ─── ACT ─────────────────────────────────────────────────────────
    // Register a new author user
    const authorUsername = `e2e_author_${timestamp}`
    const authorEmail = `e2e_author_${timestamp}@mail.com`

    cy.visit('/register')
    cy.get('input[placeholder="Your Name"]').type(authorUsername)
    cy.get('input[type="email"]').type(authorEmail)
    cy.get('input[type="password"]').type(password)
    cy.get('button').contains('Sign up').click()
    cy.get('.navbar', { timeout: 6000 }).should('contain', authorUsername)

    // Navigate to create article screen
    cy.get('a').contains('New Post').click()

    // Fill in article details (excluding the custom tag widget)
    cy.get('input[placeholder="Article Title"]').type(articleTitle)
    cy.get('input[placeholder="What\'s this article about?"]').type(articleDesc)
    cy.get('textarea[placeholder="Write your article (in markdown)"]').type(articleBody)

    // Publish
    cy.get('button').contains('Publish Article').click()

    // ─── ASSERT ──────────────────────────────────────────────────────
    // Check that we are redirected to the article page showing the contents
    cy.get('h1', { timeout: 6000 }).should('contain', articleTitle)
    cy.get('.article-content').should('contain', articleBody)
  })
})
