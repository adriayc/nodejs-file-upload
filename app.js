require('dotenv').config();
require('express-async-errors');
const express = require('express');
const fileUpload = require('express-fileupload'); // File upload
const cloudinary = require('cloudinary').v2; // Cloudinary v2
// Connect DB
const connectDB = require('./db/connect');
// Custom middlewares
const notFoundMiddleware = require('./middleware/not-found');
const errorHandlerMiddleware = require('./middleware/error-handler');
// Routers
const productRouter = require('./routes/productRoutes');

const app = express();

// Config
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});

// Middlewares
app.use(express.static('./public')); // Add front-end
app.use(express.json());
// app.use(fileUpload()); // Call file upload
app.use(fileUpload({ useTempFiles: true })); // Call file upload - cloudinary

// Routes
app.get('/', (req, res) => {
  res.send('<h1>File/Image Upload</h1>');
});

app.use('/api/v1/products', productRouter);

// Custom middlewares
app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

const port = process.env.PORT || 3000;

const start = async () => {
  try {
    // Connect database
    await connectDB(process.env.MONGO_URI);
    // Listen port
    app.listen(port, () => {
      console.log(`Server is listening on port ${port}`);
    });
  } catch (error) {
    console.log(error);
  }
};

start();
