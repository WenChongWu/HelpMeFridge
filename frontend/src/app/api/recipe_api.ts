// recipe_api.ts
import { RecipeList } from './models/Recipe';
import { base_url } from './base_api';
import {getAuthToken} from './user_api';

// ! In the model there is a typo in the response

export async function getRecipes(): Promise<RecipeList> {
  //return demoRecipeList;
  const token = getAuthToken();
  const url = `${base_url}/recipes`;
  const options: RequestInit = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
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


export const demoRecipeList: RecipeList = {"recipe":[{"recipeName":"Cheese Omelette","IngredientsName":"Eggs and Cheese","recipeExtensiveDescriptionMarkdown":"A simple and delicious cheese omelette packed with flavor. Perfect for breakfast or a quick meal.","itemsInFrontendFormat":[{"name":"Eggs","amount":4,"unit":"piece"},{"name":"Cheese","amount":50,"unit":"g"},{"name":"Butter","amount":20,"unit":"g"},{"name":"Milk","amount":50,"unit":"ml"}]},{"recipeName":"Apple Banana Smoothie","IngredientsName":"Bananas and Apple","recipeExtensiveDescriptionMarkdown":"A refreshing smoothie made with fresh apples and bananas, blended with milk for a creamy texture.","itemsInFrontendFormat":[{"name":"Apple","amount":2,"unit":"piece"},{"name":"Bananas","amount":3,"unit":"piece"},{"name":"Milk","amount":200,"unit":"ml"}]},{"recipeName":"Banana Pancakes","IngredientsName":"Bananas and Eggs","recipeExtensiveDescriptionMarkdown":"Fluffy banana pancakes made with ripe bananas and eggs, a delectable breakfast treat.","itemsInFrontendFormat":[{"name":"Bananas","amount":2,"unit":"piece"},{"name":"Eggs","amount":2,"unit":"piece"},{"name":"Butter","amount":50,"unit":"g"},{"name":"Milk","amount":100,"unit":"ml"}]},{"recipeName":"Cheesy Scrambled Eggs","IngredientsName":"Eggs and Cheese","recipeExtensiveDescriptionMarkdown":"Rich scrambled eggs with melted cheese, perfect for a hearty breakfast.","itemsInFrontendFormat":[{"name":"Eggs","amount":2,"unit":"piece"},{"name":"Cheese","amount":25,"unit":"g"},{"name":"Butter","amount":30,"unit":"g"},{"name":"Milk","amount":30,"unit":"ml"}]},{"recipeName":"Apple and Banana Fruit Bowl","IngredientsName":"Apples and Bananas","recipeExtensiveDescriptionMarkdown":"A healthy and sweet fruit bowl made with fresh apple slices and bananas, perfect for a light snack.","itemsInFrontendFormat":[{"name":"Apple","amount":2,"unit":"piece"},{"name":"Bananas","amount":1,"unit":"piece"}]}]};

export async function getDemoRecipes(): Promise<RecipeList> {
  return new Promise((resolve) => {
    resolve(demoRecipeList);
  });
}
