import { Component } from '@angular/core';
import {RecipeListComponent} from '../recipe-list/recipe-list.component';
import {NgIf} from '@angular/common';
import {Recipe} from '../../../../../api/models/Recipe';
import {getRecipes} from '../../../../../api/recipe_api';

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


  recipes: Recipe[] = [];

  async onGenerateClick(): Promise<void> {
    try {
      this.recipes = await getRecipes();
      console.log('Recipes:', this.recipes);
    } catch (error) {
      console.error('Error fetching recipes:', error);
    }
  }
}
