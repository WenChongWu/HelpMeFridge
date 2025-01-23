//userRoutes.js
const express = require('express');
const { registerUser, loginUser, getUserProfile } = require('../controllers/userController');
const authenticate = require('../middleware/auth');

const router = express.Router();

// Public routes
router.post('/register', registerUser); // Register a new user
router.post('/login', loginUser);       // Login a user

// Protected routes
router.get('/profile', authenticate, getUserProfile); // Get user profile (protected)

module.exports = router;
