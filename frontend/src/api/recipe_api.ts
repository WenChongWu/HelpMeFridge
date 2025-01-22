import {Recipe} from './models/Recipe';
import {base_url, getAuthHeaders} from './base_api';


export async function getRecipes(): Promise<Recipe[]> {
  const url = `${base_url}/recipes`;
  console.log(url)

  const options: RequestInit = {
    method: 'POST',
    headers: getAuthHeaders(),
  };

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to get recipes: ${errorText}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Error in getRecipes: ${error}`);
    throw error;
  }
}
