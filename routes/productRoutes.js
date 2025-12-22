const express = require('express');
// Controllers
const {
  createProduct,
  getAllProduct,
} = require('../controllers/productController');
const { uploadProductImage } = require('../controllers/uploadsController');

const router = express.Router();

router.route('/').post(createProduct).get(getAllProduct);
router.route('/uploads').post(uploadProductImage);

module.exports = router;
