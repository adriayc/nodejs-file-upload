const path = require('path');
const { StatusCodes } = require('http-status-codes');

const uploadProductImage = async (req, res) => {
  // console.log(req.files);
  const productImage = req.files.image;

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

module.exports = {
  uploadProductImage,
};
