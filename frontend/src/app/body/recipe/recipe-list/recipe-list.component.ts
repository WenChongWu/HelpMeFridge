// recipe/recipe-list/recipe-list.component.ts
import { Component } from '@angular/core';
import { getRecipes } from '../../../api/recipe_api';
import { NgFor, NgIf } from '@angular/common';
import { RecipeListElementComponent } from '../recipe-list-element/recipe-list-element.component';

@Component({
  selector: 'app-recipe-list',
  standalone: true,
  imports: [NgFor, RecipeListElementComponent, NgIf],
  templateUrl: './recipe-list.component.html',
  styleUrls: ['./recipe-list.component.css']
})
export class RecipeListComponent {
  recipes: any[] = [];
  isLoading = false;
  errorMessage = '';

  public async loadRecipes() {
    this.isLoading = true;
    this.errorMessage = '';

    try {
      const response = await getRecipes();
      console.log(response);
      this.recipes = response.recipe;
    } catch (error) {
      console.error('Failed to load recipes:', error);
      this.errorMessage = 'Failed to load recipes. Please try again.';
    } finally {
      this.isLoading = false;
    }
  }
}
