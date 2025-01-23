//itemRoutes.js
const express = require('express');
const {
    createItem,
    getGroceryListItems,
    getFridgeItems,
    getUnits,
    deleteGroceryItem,
    updateGroceryItem
} = require('../controllers/itemController');
const authenticate = require('../middleware/auth');

const BASE_ROUTE = '/item';

const router = express.Router();

router.post(`${BASE_ROUTE}/create`, authenticate, createItem);
router.get(`${BASE_ROUTE}/fridge`, authenticate, getFridgeItems);
router.get(`${BASE_ROUTE}/groceryList`, authenticate, getGroceryListItems);
router.get(`${BASE_ROUTE}/units`, authenticate, getUnits);
router.delete(`${BASE_ROUTE}/:id`, authenticate, deleteGroceryItem);
router.put(`${BASE_ROUTE}/:id`, authenticate, updateGroceryItem);

module.exports = router;
