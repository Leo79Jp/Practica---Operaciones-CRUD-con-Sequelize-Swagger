const express = require('express');
const app = express();

app.use(express.json());

const productsRouter = require('./routeProducts');

app.use('/products', productsRouter);

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Hello World! from the API',
    version: '1.0.0',
    endpoints: {
        products: '/products',
    },
    examples: {
        getProducts: '/products',
        createProduct: '/products',
        bulkCreateProducts: '/products/bulk',
        getProductById: '/products/:id',
        updateProductById: '/products/:id',
        deleteProductById: '/products/:id',
    }
  });
});


module.exports = app;