import fetch, { RequestInit } from 'node-fetch';

import { RecipeList } from '../models/Recipe';

const base_url = "http://localhost:3000/api"

// ! In the model there is a typo in the response

export async function getRecipes(): Promise<RecipeList> {
  const url = `${base_url}/recipes`;
  const options: RequestInit = {
    method: 'GET',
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
