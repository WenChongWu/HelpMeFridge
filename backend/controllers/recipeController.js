//recipeController.js
const OpenAI = require('openai');
const { Item, ALLOWED_UNITS} = require('../models/Item');

const openai = new OpenAI();

const generateRecipes = async (req, res) => {
    try {
        const fridgeItems = await Item.find({
            location: 'fridge',
            user: req.user.id
        });

        if (!fridgeItems.length) {
            return res.status(400).json({ error: 'No items found in the fridge to generate recipes.' });
        }

        const ingredientsList = fridgeItems.map(
            (item) => `${item.amount} ${item.unit} of ${item.name}`
        ).join(', ');

        const response = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [
                {
                    role: 'system',
                    content: 'You are a helpful assistant that creates recipes in a strict JSON format.\n' +
                        'Respond ONLY with valid JSON containing:\n' +
                        '- recipeName: string\n' +
                        '- IngredientsName: string\n' +
                        '- recipeExtensiveDescriptionMarkdown: string (markdown formatted)\n' +
                        '- itemsInFrontendFormat: array of objects with:\n' +
                        '  - name: string\n' +
                        '  - amount: number\n' +
                        `  - unit: one of ${ALLOWED_UNITS}\n` +
                        'Example response format:\n' +
                        '{"recipe": [{"recipeName":"","IngredientsName":"","recipeExtensiveDescriptionMarkdown":"","itemsInFrontendFormat":[{"name":"","amount":0,"unit":""}]}]}'
                },
                {
                    role: 'user',
                    content: `Create five recipes using: ${ingredientsList}. Use EXACTLY this JSON format:\n` +
                        '{"recipe": [{"recipeName":"","IngredientsName":"","recipeExtensiveDescriptionMarkdown":"","itemsInFrontendFormat":[{"name":"","amount":0,"unit":""}]}]}\n' +
                        '- Ensure "unit" uses only allowed values\n' +
                        '- Include ALL recipes in one "recipe" array\n' +
                        '- ONLY show recipes where all ingredients are given\n' +
                        '- Give me a detailed description for the recipe\n' +
                        '- "amount" must be numbers not strings\n' +
                        '- Remove any markdown or extra text'
                },
            ],
            response_format: { type: "json_object" },
        });

        const recipes = JSON.parse(response.choices[0].message.content);

        // Validate structure
        if (!recipes.recipe || !Array.isArray(recipes.recipe)) {
            throw new Error('Invalid recipe format from AI');
        }

        res.status(200).json(recipes);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({
            error: 'Failed to generate recipes',
            details: error.message
        });
    }
};

module.exports = { generateRecipes };