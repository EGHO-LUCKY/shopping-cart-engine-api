const router = require('express').Router();
const userController = require('../controller/userController');
const { authenticate, authorizeRole } = require('../middleware/auth');
const validateId = require('../middleware/validate');

// registration and login route
router.post('/auth/register', userController.createUser);
router.post('/auth/verify-email', userController.verifyEmail);
router.post('/auth/login', userController.loginUser);


// password reset route
router.post('/auth/forgot-password', userController.forgotPassword);
router.post('/auth/reset-password', userController.resetPassword);


// users route
router.get('/users', authenticate, authorizeRole('admin'), userController.getUsers);
router.get('/users/:id', authenticate, authorizeRole('admin'), validateId, userController.getUserById);

module.exports = router;