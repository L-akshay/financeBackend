
const jwt = require('jsonwebtoken')
const authRepository = require('../repositories/auth.repositories')
const AppError = require('../utils/AppError')

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  )
}

const register = async ({ name, email, password, role }) => {
  // check if user already exists
  const existingUser = await authRepository.findUserByEmail(email)
  if (existingUser) throw new AppError('Email already registered', 400)

  // create user — password hashing happens automatically in pre('save')
  const user = await authRepository.createUser({ name, email, password, role })

  // generate token
  const token = generateToken(user)

  // return user without password
  user.password = undefined

  return { user, token }
}

const login = async ({ email, password }) => {
  // find user with password explicitly
  const user = await authRepository.findUserByEmail(email)
  if (!user) throw new AppError('Invalid email or password', 401)

  // check if account is active
  if (!user.isActive) throw new AppError('Account is deactivated', 403)

  // compare password
  const isMatch = await user.comparePassword(password)
  if (!isMatch) throw new AppError('Invalid email or password', 401)

  // generate token
  const token = generateToken(user)

  // hide password before returning
  user.password = undefined

  return { user, token }
}

module.exports = { register, login }