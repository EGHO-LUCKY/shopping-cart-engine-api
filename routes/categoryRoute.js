const router = require('express').Router();
const categoryController = require('../controller/categoryController');
const validateId = require('../middleware/validate');

// products
router.post('/category/create', categoryController.createCategory);
router.get('/category', categoryController.getCategories);
router.post('/category/:id', validateId, categoryController.updateCategoryById);

module.exports = router;