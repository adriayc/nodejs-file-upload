const { StatusCodes } = require('http-status-codes');
// Models
const Product = require('../models/Product');

const createProduct = (req, res) => {
  res.send('create product');
};

const getAllProduct = (req, res) => {
  res.send('list of product');
};

module.exports = {
  createProduct,
  getAllProduct,
};
