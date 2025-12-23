const path = require('path');
const fs = require('fs');
const { StatusCodes } = require('http-status-codes');
const cloudinary = require('cloudinary').v2;
// Custom errors
const CustomError = require('../errors');

// Upload files to the server
const uploadProductImageLocal = async (req, res) => {
  // console.log(req.files);
  // Check if file exists
  if (!req.files) {
    // throw new CustomError.BadRequestError('No file uploaded');
    throw new CustomError.BadRequestError('No file uploaded');
  }

  const productImage = req.files.image;
  // Check format
  if (!productImage.mimetype.startsWith('image')) {
    throw new CustomError.BadRequestError('Please upload image');
  }
  // Check size
  const maxSize = 1024 * 1024;
  if (productImage.size > maxSize) {
    throw new CustomError.BadRequestError('Please upload image smaller 1KB');
  }

  const imagePath = path.join(
    __dirname,
    '../public/uploads/' + `${productImage.name}`
  );
  await productImage.mv(imagePath);

  // Front-end (URL: http://localhost:3000/uploads/filename.jpeg|jpg|png)
  res
    .status(StatusCodes.OK)
    .json({ image: { src: `/uploads/${productImage.name}` } });
};

// Upload files to cloudinary
const uploadProductImage = async (req, res) => {
  // console.log(req.files.image);
  const result = await cloudinary.uploader.upload(
    req.files.image.tempFilePath,
    {
      use_filename: true,
      folder: 'file-upload',
    }
  );
  // console.log(result);

  // Remove temp files
  fs.unlinkSync(req.files.image.tempFilePath);

  res.status(StatusCodes.OK).json({ image: { src: result.secure_url } });
};

module.exports = {
  uploadProductImage,
};
