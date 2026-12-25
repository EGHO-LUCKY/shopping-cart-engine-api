const router = require('express').Router();
const categoryController = require('../controller/categoryController');
const validateId = require('../middleware/validate');
const { authorizeRole } = require('../middleware/auth');

// products
router.post('/category/create', authorizeRole('admin'), categoryController.createCategory);
router.get('/category', categoryController.getCategories);
router.put('/category/:id', validateId, categoryController.updateCategoryById);

module.exports = router;