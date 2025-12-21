const { StatusCodes } = require('http-status-codes');
// Custom errors
const CustomAPIError = require('./custom-api');

class NotFoundError extends CustomAPIError {
  constructor(message) {
    super(message);
    this.statusCode = StatusCodes.NOT_FOUND; // 404
  }
}

module.exports = NotFoundError;
