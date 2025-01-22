// recipe/recipe-dialog-page/recipe-dialog-page.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { deleteItem, getFridgeItemList } from '../../../api/item_api';
import { Item } from '../../../api/models/Item';
import {NgForOf} from '@angular/common';

@Component({
  selector: 'app-recipe-dialog-page',
  templateUrl: './recipe-dialog-page.component.html',
  imports: [
    NgForOf
  ],
  styleUrls: ['./recipe-dialog-page.component.css']
})
export class RecipeDialogPageComponent {
  @Input() recipe2!: { name: string; ingredients: string[] };
  @Output() ingredientsUsed = new EventEmitter<void>();
  showDialog = false;

  async cookRecipe() {
    try {
      const fridgeItems = await getFridgeItemList();

      // Delete all matching ingredients
      for (const ingredient of this.recipe2.ingredients) {
        const matchingItems = fridgeItems.filter(item => item.name === ingredient);
        for (const item of matchingItems) {
          await deleteItem(item._id);
        }
      }

      alert('Ingredients used in recipe removed from fridge!');
      this.ingredientsUsed.emit();
      this.closeDialog();
    } catch (error) {
      console.error('Failed to remove ingredients:', error);
      alert('Failed to remove some ingredients. Please check your fridge.');
    }
  }

  openDialog() { this.showDialog = true; }
  closeDialog() { this.showDialog = false; }
}
