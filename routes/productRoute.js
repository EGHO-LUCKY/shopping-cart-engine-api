const router = require('express').Router();
const productController = require('../controller/productController');
const validateId = require('../middleware/validate');

// products
router.post('/products/create', productController.createProduct);
router.get('/products', productController.getProducts);
router.get('/products/:id', validateId, productController.getProductById);
router.post('/products/:id', validateId, productController.updateProductById);
router.delete('/products/:id', validateId, productController.deleteProductById);

module.exports = router;