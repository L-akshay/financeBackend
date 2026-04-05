
class AppError extends Error {
  constructor(message, statusCode) {
    super(message)         
    this.statusCode = statusCode
    this.isOperational = true   // our errors vs unexpected crashes
  }
}

module.exports = AppError