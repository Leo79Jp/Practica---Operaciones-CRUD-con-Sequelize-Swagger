const router = require('express').Router();

const{
    getProducts,
    createProduct,
    bulkCreateProducts,
    getProductById,
    updateProductById,
    deleteProductById
} = require('../controllers/controllerProducts');

router.get('/', getProducts);
// CRUD operations
router.get('/:id', getProductById);
router.put('/:id', updateProductById);
router.delete('/:id', deleteProductById);   
// Create a new product
router.post('/', createProduct);
router.post('/bulk', bulkCreateProducts);


module.exports = router;

