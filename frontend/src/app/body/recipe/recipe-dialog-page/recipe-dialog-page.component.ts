// recipe/recipe-dialog-page/recipe-dialog-page.component.ts
import { Component, Input } from '@angular/core';
import {createItem} from '../../../api/item_api';

@Component({
  selector: 'app-recipe-dialog-page',
  templateUrl: './recipe-dialog-page.component.html',
  styleUrls: ['./recipe-dialog-page.component.css']
})
export class RecipeDialogPageComponent {
  @Input() recipe2!: { name: string; ingredients: string[] };
  showDialog = false;
  expiryDate = '';

  async cookRecipe() {
    try {
      for (const ingredient of this.recipe2.ingredients) {
        await createItem(ingredient, 1, 'unit', this.expiryDate, 'fridge');
      }
      alert('All ingredients added to fridge!');
      this.closeDialog();
    } catch (error) {
      console.error('Failed to add ingredients:', error);
      alert('Failed to add some ingredients. Please check your fridge.');
    }
  }

  openDialog() { this.showDialog = true; }
  closeDialog() {
    this.showDialog = false;
    this.expiryDate = '';
  }
}
