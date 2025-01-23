//itemController.js
const { Item, ALLOWED_UNITS } = require('../models/item');

/**
 * @desc    Create a new grocery/fridge item
 * @route   POST /groceryItem/create
 * @access  Protected
 */
const createItem = async (req, res, next) => {
    console.log("createItem: ", req.body);
    try {
        const { name, amount, unit, expiresAt, location } = req.body;

        // Basic validation
        if (!name || !amount || !unit) {
            return res.status(400).json({ message: 'Name, amount, and unit are required.' });
        }

        if (!ALLOWED_UNITS.includes(unit)) {
            return res.status(400).json({ message: 'Invalid unit.' });
        }

        const newItem = new Item({
            user: req.user.id,
            name,
            amount,
            unit,
            expiresAt,
            location
        });
        await newItem.save();

        res.status(201).json({
            message: 'Item created successfully.',
            item: newItem,
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Get all Grocery List items
 * @route   GET /groceryItem/grocery
 * @access  Protected
 */
const getGroceryListItems = async (req, res, next) => {
    try {
        const groceryItems = await Item.find({
            location: 'groceryList',
            user: req.user.id
        });
        res.status(200).json(groceryItems);
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Get all Fridge items
 * @route   GET /groceryItem/fridge
 * @access  Protected
 */
const getFridgeItems = async (req, res, next) => {
    try {
        const fridgeItems = await Item.find({
            location: 'fridge',
            user: req.user.id
        });
        res.status(200).json(fridgeItems);
    } catch (error) {
        next(error);
    }
};



/**
 * @desc    Get allowed units
 * @route   GET /groceryItem/units
 * @access  Protected
 */
const getUnits = (req, res) => {
    res.status(200).json({
        allowedUnits: ALLOWED_UNITS
    });
};

/**
 * @desc    Delete an item by ID
 * @route   DELETE /groceryItem/:id
 * @access  Protected
 */
const deleteGroceryItem = async (req, res, next) => {
    try {
        const { id } = req.params;
        const deletedItem = await Item.findOneAndDelete({
            _id: id,
            user: req.user.id
        });

        if (!deletedItem) {
            return res.status(404).json({ message: 'Item not found.' });
        }

        res.status(200).json({
            message: 'Item deleted successfully.',
            item: deletedItem,
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Update an item by ID
 * @route   PUT /groceryItem/:id
 * @access  Protected
 */
const updateItem = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, amount, unit, expiresAt, location } = req.body;

        // Validate unit if provided
        if (unit && !ALLOWED_UNITS.includes(unit)) {
            return res.status(400).json({ message: 'Invalid unit.' });
        }

        // Find and update item
        const updatedItem = await Item.findOneAndUpdate(
            { _id: id, user: req.user.id },
            { name, amount, unit, expiresAt, location },
            { new: true }
        );

        if (!updatedItem) {
            return res.status(404).json({ message: 'Item not found.' });
        }

        res.status(200).json({
            message: 'Item updated successfully.',
            item: updatedItem,
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createItem,
    getGroceryListItems,
    getFridgeItems,
    getUnits,
    deleteGroceryItem,
    updateGroceryItem: updateItem,
};
