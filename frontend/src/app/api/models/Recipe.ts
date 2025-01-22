// Recipe.ts
export interface Recipe {
  "recipeName": string,
  "IngredientsName": string,
  "recipeDescriptionMarkdown": string
}

export interface RecipeList {
  "recipe": Recipe[]
}

