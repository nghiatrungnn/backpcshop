const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { verifyToken, verifyAdmin } = require('../middlewares/verifyToken');

// Công khai
router.post('/register', authController.register);
router.post('/login', authController.login);

// Admin
router.get('/', verifyToken, verifyAdmin, authController.getAllUsers);

// User hiện tại
router.get('/me', verifyToken, authController.getCurrentUser);

// Theo ID
router.get('/:id', verifyToken, authController.getUserById);
router.put('/:id', verifyToken, authController.updateUser);
router.delete('/:id', verifyToken, verifyAdmin, authController.deleteUser);

module.exports = router;
