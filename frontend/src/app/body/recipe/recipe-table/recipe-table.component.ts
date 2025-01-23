// recipe/recipe-table/recipe-table.component.ts
import { Component, ContentChild } from '@angular/core';
import { RecipeListComponent } from '../recipe-list/recipe-list.component';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-recipe-table',
  standalone: true,
  imports: [NgIf],
  templateUrl: './recipe-table.component.html',
  styleUrls: ['./recipe-table.component.css']
})
export class RecipeTableComponent {
  @ContentChild(RecipeListComponent) recipeList!: RecipeListComponent;
  isGenerating = false;
  generateError = '';

  async onGenerateClick() {
    this.generateError = '';
    this.isGenerating = true;

    try {
      if (this.recipeList) {
        await this.recipeList.loadRecipes();
      } else {
        console.error('Recipe list component not found');
        this.generateError = 'Failed to initialize recipe generator';
      }
    } catch (error) {
      this.generateError = 'Failed to generate recipes. Please try again.';
    } finally {
      this.isGenerating = false;
    }
  }
}
