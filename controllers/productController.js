const { StatusCodes } = require('http-status-codes');
// Models
const Product = require('../models/Product');

const createProduct = async (req, res) => {
  console.log(req.body);
  const product = await Product.create(req.body);

  res.status(StatusCodes.CREATED).json({ product });
};

const getAllProduct = async (req, res) => {
  const products = await Product.find({});

  res.status(StatusCodes.OK).json({ products });
};

module.exports = {
  createProduct,
  getAllProduct,
};
