
const authService = require('../services/auth.service')
const { sendSuccess } = require('../utils/response')

const register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body
    const result = await authService.register({ name, email, password, role })
    sendSuccess(res, 201, result, 'User registered successfully')
  } catch (err) {
    next(err)   // passes error to global errorHandler
  }
}

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body
    const result = await authService.login({ email, password })
    sendSuccess(res, 200, result, 'Login successful')
  } catch (err) {
    next(err)
  }
}

module.exports = { register, login }