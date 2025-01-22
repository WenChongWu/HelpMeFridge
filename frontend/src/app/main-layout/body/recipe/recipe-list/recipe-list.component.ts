import { Component } from '@angular/core';
import {TableBackgroundComponent} from "../../table-background/table-background.component";
import {RecipeListElementComponent} from "../recipe-list-element/recipe-list-element.component";
import {getRecipes} from "../../../../../api/recipe_api";
import {Recipe} from "../../../../../api/models/Recipe";

@Component({
  selector: 'app-recipe-list',
  templateUrl: './recipe-list.component.html',
  styleUrls: ['./recipe-list.component.css'],
  imports: [
    TableBackgroundComponent,
    RecipeListElementComponent
  ]
})
export class RecipeListComponent {
  recipes: Recipe[] = [];

  async generateRecipes() {
    try {
      this.recipes = await getRecipes();
      console.log('Recipes:', this.recipes);
    } catch (error) {
      console.error('Error fetching recipes:', error);
    }
  }
}
