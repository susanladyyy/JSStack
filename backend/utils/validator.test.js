const { validEmail } = require('./validator')

describe('Email Validation Logic', () => {
    test('should return true for a valid email format', () => {
        expect(validEmail('test@samsung.com')).toBe(true)
    })
    test('shoud return false for an invalid email format', () => {
        expect(validEmail('test.samsung.som')).toBe(false)
    })
})