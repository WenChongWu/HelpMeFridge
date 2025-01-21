import { Component } from '@angular/core';
import {getRecipes} from '../../../../api/recipe_api';
import {RecipeListComponent} from '../recipe-list/recipe-list.component';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-recipe-list-generate',
  templateUrl: './recipe-list-generate.component.html',
  imports: [
    RecipeListComponent,
    NgIf
  ],
  styleUrls: ['./recipe-list-generate.component.css']
})
export class RecipeListGenerateComponent {

  // We'll store the transformed recipes here
  recipesFromApi: { name: string; ingredients: string[] }[] = [];

  async onGenerateClick(): Promise<void> {
    try {
      const data = await getRecipes();

      // Transform each server-side recipe to the structure the recipe-list expects
      this.recipesFromApi = data.recipe.map(r => ({
        // The .name & .ingredients properties are used in your existing code
        name: r.recipeName,
        // If IngredientsName is a single string, split it, or handle it appropriately:
        ingredients: r.IngredientsName.split(',').map(str => str.trim()),
      }));
    } catch (error) {
      console.error('Error fetching recipes:', error);
    }
  }
}
