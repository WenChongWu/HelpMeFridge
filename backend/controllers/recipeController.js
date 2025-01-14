const OpenAI = require('openai');
const { Item } = require('../models/Item');

const openai = new OpenAI();

const generateRecipes = async (req, res) => {
    try {
        // Fetch all items located in the fridge
        const fridgeItems = await Item.find({ location: 'fridge' });

        if (!fridgeItems.length) {
            return res.status(400).json({ error: 'No items found in the fridge to generate recipes.' });
        }

        // Build the list of ingredients from the fridge items
        const ingredientsList = fridgeItems.map(
            (item) => `${item.amount} ${item.unit} of ${item.name}`
        ).join(', ');

        console.log('Ingredients list:', ingredientsList);
        // OpenAI API request
        const response = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [
                {
                    role: 'system',
                    content: 'You are a helpful assistant that creates recipes in a predefined json format.\n' +
                        '{"recipe": [{"recipeName":"","IngredientsName":"","recipeDescritptionMarkdown":""},{"recipeName":"","IngredientsName":"","recipeDescritptionMarkdown":""}]}',
                },
                {
                    role: 'user',
                    content: `Create list of five different recipes that can be made using these ingredients: ${ingredientsList}.  Format each recipe in the given JSON structure. Remove anything which avoids me to use it in my code.`,
                },
            ],
            response_format: { type: "json_object" },
        });

        console.log(response);

        console.log(response.choices[0].message.content.toString());
        const recipes = response.choices[0].message.content;

        // Ensure the response contains valid JSON
        try {
            const parsedRecipes = JSON.parse(recipes);
            res.status(200).json(parsedRecipes);
        } catch (parseError) {
            console.error('Failed to parse OpenAI response:', parseError);
            res.status(500).json({ error: 'Failed to parse recipes from OpenAI response.' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'An error occurred while generating recipes.' });
    }
};

module.exports = { generateRecipes };
