// recipe_api.ts
import { RecipeList } from './models/Recipe';
import { base_url } from './base_api';

// ! In the model there is a typo in the response

export async function getRecipes(): Promise<RecipeList> {
  return demoRecipeList;
  const url = `${base_url}/recipes`;
  const options: RequestInit = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  }

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error('Failed to get recipes');
    }
    return await response.json() as Promise<RecipeList>;
  } catch (error) {
    console.error(`Error on getRecipes: ${error}`);
    throw error;
  }
}


export const demoRecipeList: RecipeList = {
  "recipe": [
    {
      "recipeName": "Apple Banana Pancakes",
      "IngredientsName": "Apples, Bananas, Milk, Eggs, Butter",
      "recipeExtensiveDescriptionMarkdown": "To make delicious apple banana pancakes, mash 1 kg of bananas and finely chop 1 kg of apples. In a large mixing bowl, combine the mashed bananas and chopped apples with 500 ml of milk. Crack two eggs into the mix and whisk until well combined. In a frying pan, melt 50 g of butter over medium heat. Pour a scoop of the pancake batter into the pan and cook until bubbles form on the surface. Flip the pancake and cook until golden brown. Serve warm with a dollop of butter.",
      "itemsInFrontendFormat": [
        {"name": "Apples", "amount": 1, "unit": "kg"},
        {"name": "Bananas", "amount": 1, "unit": "kg"},
        {"name": "Milk", "amount": 500, "unit": "ml"},
        {"name": "Eggs", "amount": 2, "unit": "piece"},
        {"name": "Butter", "amount": 50, "unit": "g"}
      ]
    },
    {
      "recipeName": "Cheesy Apple Omelette",
      "IngredientsName": "Apples, Eggs, Cheese, Butter",
      "recipeExtensiveDescriptionMarkdown": "For a light and cheesy omelette, grate 50 g of cheese and thinly slice 500 g of apples. Beat three eggs in a bowl and sprinkle salt to taste. In a non-stick skillet, melt 50 g of butter over medium heat. Add the sliced apples to the pan and cook until tender. Pour in the beaten eggs and swirl to cover the apples evenly. Sprinkle the grated cheese on top and cook until the eggs are set. Fold the omelette in half and serve immediately.",
      "itemsInFrontendFormat": [
        {"name": "Apples", "amount": 500, "unit": "g"},
        {"name": "Eggs", "amount": 3, "unit": "piece"},
        {"name": "Cheese", "amount": 50, "unit": "g"},
        {"name": "Butter", "amount": 50, "unit": "g"}
      ]
    },
    {
      "recipeName": "Apple Banana Smoothie",
      "IngredientsName": "Apples, Bananas, Milk",
      "recipeExtensiveDescriptionMarkdown": "Create a refreshing apple banana smoothie by peeling and slicing 1 kg of bananas and 1 kg of apples. In a blender, combine the fruits with 500 ml of milk. Blend until smooth and creamy. Pour into glasses and enjoy your healthy smoothie. It's an excellent drink for breakfast or a quick snack.",
      "itemsInFrontendFormat": [
        {"name": "Apples", "amount": 1, "unit": "kg"},
        {"name": "Bananas", "amount": 1, "unit": "kg"},
        {"name": "Milk", "amount": 500, "unit": "ml"}
      ]
    },
    {
      "recipeName": "Banana Egg Muffins",
      "IngredientsName": "Bananas, Eggs, Butter",
      "recipeExtensiveDescriptionMarkdown": "Prepare simple banana egg muffins by mashing 1 kg of bananas. In a large bowl, beat two eggs and combine with the mashed bananas. Melt 50 g of butter and mix it into the batter. Preheat your oven to 180°C. Grease a muffin tray with a bit more butter. Pour the batter into the muffin cups, filling each about two-thirds full. Bake for 15-20 minutes or until a toothpick comes out clean. Let them cool before serving.",
      "itemsInFrontendFormat": [
        {"name": "Bananas", "amount": 1, "unit": "kg"},
        {"name": "Eggs", "amount": 2, "unit": "piece"},
        {"name": "Butter", "amount": 50, "unit": "g"}
      ]
    },
    {
      "recipeName": "Apple Cheese Sandwich",
      "IngredientsName": "Apples, Cheese, Butter",
      "recipeExtensiveDescriptionMarkdown": "For a quick apple cheese sandwich, slice 500 g of apples and 50 g of cheese. Spread 50 g of butter on four slices of bread. Layer the apple slices and cheese between the bread slices to make two sandwiches. Heat a frying pan over medium heat and place the sandwiches in the pan, buttered side down. Cook until the bread is golden brown and the cheese is melted. Serve the sandwiches warm.",
      "itemsInFrontendFormat": [
        {"name": "Apples", "amount": 500, "unit": "g"},
        {"name": "Cheese", "amount": 50, "unit": "g"},
        {"name": "Butter", "amount": 50, "unit": "g"}
      ]
    }
  ]
};

// Mock function that returns demo data immediately
export async function getDemoRecipes(): Promise<RecipeList> {
  return new Promise((resolve) => {
    resolve(demoRecipeList);
  });
}
