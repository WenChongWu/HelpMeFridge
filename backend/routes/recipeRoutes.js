//recipeRoutes.js
const express = require('express');
const { generateRecipes } = require('../controllers/recipeController');
const authenticate = require("../middleware/auth");

const router = express.Router();

router.post('/recipes', authenticate, generateRecipes);

module.exports = router;
