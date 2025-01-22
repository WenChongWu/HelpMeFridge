// recipe/recipe-list/recipe-list.component.ts
import { Component } from '@angular/core';
import { getRecipes } from '../../../api/recipe_api';
import { NgFor } from '@angular/common';
import { RecipeListElementComponent } from '../recipe-list-element/recipe-list-element.component';

@Component({
  selector: 'app-recipe-list',
  standalone: true,
  imports: [NgFor, RecipeListElementComponent],
  templateUrl: './recipe-list.component.html',
  styleUrls: ['./recipe-list.component.css']
})
export class RecipeListComponent {
  recipes: any[] = [];

  async ngOnInit() {
    await this.loadRecipes();
  }

  public async loadRecipes() {
    try {
      const response = await getRecipes();
      this.recipes = response.recipe.map((r: any) => ({
        name: r.recipeName,
        ingredients: r.IngredientsName.split(', '),
        description: r.recipeDescriptionMarkdown
      }));
    } catch (error) {
      console.error('Failed to load recipes:', error);
    }
  }
}
