require('dotenv').config();
require('express-async-errors');
const express = require('express');
// Connect DB
const connectDB = require('./db/connect');
// Custom middlewares
const notFoundMiddleware = require('./middleware/not-found');
const errorHandlerMiddleware = require('./middleware/error-handler');
// Routers
const productRouter = require('./routes/productRoutes');

const app = express();

// Middlewares
app.use(express.json());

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
