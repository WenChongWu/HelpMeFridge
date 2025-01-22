// recipe/recipe-table/recipe-table.component.ts
import { Component, ViewChild } from '@angular/core';
import { RecipeListComponent } from '../recipe-list/recipe-list.component';

@Component({
  selector: 'app-recipe-table',
  standalone: true,
  templateUrl: './recipe-table.component.html',
  styleUrls: ['./recipe-table.component.css']
})
export class RecipeTableComponent {
  @ViewChild(RecipeListComponent) recipeList!: RecipeListComponent;

  onGenerateClick() {
    this.recipeList.loadRecipes().then(r => console.log('Recipes loaded:', r));
  }
}
