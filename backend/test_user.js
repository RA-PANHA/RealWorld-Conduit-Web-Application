const assert = require('assert')
const models = require('./models')

describe('User Model Unit Tests', () => {
  let sequelize
  let User

  before(async () => {
    // Initialize in-memory SQLite database
    sequelize = models()
    await sequelize.sync({ force: true })
    User = sequelize.models.User
  })

  after(async () => {
    await sequelize.close()
  })

  // ====================================================
  // Cryptography Unit Tests
  // ====================================================

  it('1. User.setPassword should generate salt and hash (Happy Path)', () => {
    const tempUser = {}
    User.setPassword(tempUser, 'mypassword123')
    
    assert.ok(tempUser.salt, 'Salt should be generated')
    assert.ok(tempUser.hash, 'Hash should be generated')
    assert.strictEqual(typeof tempUser.salt, 'string')
    assert.strictEqual(typeof tempUser.hash, 'string')
  })

  it('2. User.validPassword should return true for correct password (Happy Path)', () => {
    const tempUser = {}
    User.setPassword(tempUser, 'mypassword123')
    
    const isValid = User.validPassword(tempUser, 'mypassword123')
    assert.strictEqual(isValid, true, 'Should validate correct password')
  })

  it('3. User.validPassword should return false for incorrect password (Sad Path)', () => {
    const tempUser = {}
    User.setPassword(tempUser, 'mypassword123')
    
    const isValid = User.validPassword(tempUser, 'wrongpassword')
    assert.strictEqual(isValid, false, 'Should reject incorrect password')
  })

  // ====================================================
  // Username Validation Unit Tests
  // ====================================================

  it('4. User validation should succeed for a valid username (Happy Path)', async () => {
    const user = User.build({
      username: 'validuser',
      email: 'validemail@mail.com'
    })
    User.setPassword(user, 'password')

    try {
      await user.validate()
      assert.ok(true, 'Validation should pass')
    } catch (err) {
      assert.fail(`Validation failed for valid username: ${err.message}`)
    }
  })

  it('5. User validation should fail for username shorter than 3 characters (Sad Path)', async () => {
    const user = User.build({
      username: 'ab',
      email: 'validemail@mail.com'
    })
    User.setPassword(user, 'password')

    let hasValidationError = false
    try {
      await user.validate()
    } catch (err) {
      hasValidationError = true
      assert.ok(err.errors && err.errors.some(e => e.path === 'username'), 'Validation error should be on username')
    }
    assert.ok(hasValidationError, 'Validation should have failed for short username ("ab")')
  })

  it('6. User validation should fail for username longer than 40 characters (Sad Path)', async () => {
    const user = User.build({
      username: 'a'.repeat(41),
      email: 'validemail@mail.com'
    })
    User.setPassword(user, 'password')

    let hasValidationError = false
    try {
      await user.validate()
    } catch (err) {
      hasValidationError = true
      assert.ok(err.errors && err.errors.some(e => e.path === 'username'), 'Validation error should be on username')
    }
    assert.ok(hasValidationError, 'Validation should have failed for username longer than 40 chars')
  })

  it('7. User validation should fail for username containing spaces or invalid symbols (Sad Path)', async () => {
    const user = User.build({
      username: 'invalid user!',
      email: 'validemail@mail.com'
    })
    User.setPassword(user, 'password')

    let hasValidationError = false
    try {
      await user.validate()
    } catch (err) {
      hasValidationError = true
      assert.ok(err.errors && err.errors.some(e => e.path === 'username'), 'Validation error should be on username')
    }
    assert.ok(hasValidationError, 'Validation should have failed for username with spaces and symbols')
  })

  // ====================================================
  // Email Validation Unit Tests
  // ====================================================

  it('8. User validation should succeed for a valid email format (Happy Path)', async () => {
    const user = User.build({
      username: 'testuser',
      email: 'test.user+qe@domain.co.uk'
    })
    User.setPassword(user, 'password')

    try {
      await user.validate()
      assert.ok(true, 'Validation should pass for valid email format')
    } catch (err) {
      assert.fail(`Validation failed for valid email: ${err.message}`)
    }
  })

  it('9. User validation should fail for invalid email format (Sad Path)', async () => {
    const user = User.build({
      username: 'testuser',
      email: 'invalidemail.com' // missing @ symbol
    })
    User.setPassword(user, 'password')

    let hasValidationError = false
    try {
      await user.validate()
    } catch (err) {
      hasValidationError = true
      assert.ok(err.errors && err.errors.some(e => e.path === 'email'), 'Validation error should be on email')
    }
    assert.ok(hasValidationError, 'Validation should have failed for invalid email address')
  })

  // ====================================================
  // JWT Token Generation Unit Tests
  // ====================================================

  it('10. User.prototype.generateJWT should create a signed string token (Happy Path)', async () => {
    const user = await User.create({
      username: 'jwtuser',
      email: 'jwtuser@mail.com'
    })
    User.setPassword(user, 'password')
    await user.save()

    const token = user.generateJWT()
    assert.strictEqual(typeof token, 'string')
    assert.ok(token.split('.').length === 3, 'JWT should contain three dot-separated segments')

    // Clean up
    await user.destroy()
  })
})
