const router = require('express').Router();
const productController = require('../controller/productController');
const validateId = require('../middleware/validate');
const { authenticate, authorizeRole } = require('../middleware/auth');

// products
router.post('/products/create', authenticate, authorizeRole('admin'), productController.createProduct);
router.get('/products', productController.getProducts);
router.get('/products/:id', validateId, productController.getProductById);
router.put('/products/:id', authenticate, authorizeRole('admin'), validateId, productController.updateProductById);
router.delete('/products/:id', authenticate, authorizeRole('admin'), validateId, productController.deleteProductById);

module.exports = router;