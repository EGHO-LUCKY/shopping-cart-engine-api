const router = require('express').Router();
const cartController = require('../controller/cartController');
const validateId = require('../middleware/validate');

// products
router.get('/cart', cartController.showCart);
router.post('/cart/add-item', cartController.addItem);
router.delete('/cart/remove-item/:id', validateId, cartController.removeItem);
router.put('/cart/update-quantity/:id', validateId, cartController.updateQuantity);

module.exports = router;