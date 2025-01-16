const express = require('express');
const { generateRecipes } = require('../controllers/recipeController');

const router = express.Router();

router.post('/recipes', generateRecipes);

module.exports = router;
