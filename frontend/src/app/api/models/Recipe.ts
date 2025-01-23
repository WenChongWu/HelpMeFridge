// Recipe.ts
export interface Recipe {
  "recipeName": string,
  "IngredientsName": string,
  "recipeExtensiveDescriptionMarkdown": string,
  "itemsInFrontendFormat": RecipeItemsFormat[]

}

export interface RecipeItemsFormat {
  "name": string,
  "amount": number,
  "unit": string
}

export interface RecipeList {
  "recipe": Recipe[]
}

