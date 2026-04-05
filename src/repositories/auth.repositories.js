
const User = require('../models/user.model')

const createUser = async (userData) => {
  return User.create(userData)
}

const findUserByEmail = async (email) => {
  // explicitly select password because select:false hides it by default
  return User.findOne({ email }).select('+password')
}

const findUserById = async (id) => {
  return User.findById(id)
}

module.exports = { createUser, findUserByEmail, findUserById }