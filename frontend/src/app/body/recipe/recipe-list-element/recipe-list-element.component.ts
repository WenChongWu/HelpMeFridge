import { Component, Input, EventEmitter, Output } from '@angular/core';
import { Recipe } from '../../../api/models/Recipe';
import {deleteItem, getFridgeItemList, putItem} from '../../../api/item_api';
import {NgForOf, SlicePipe} from '@angular/common';
import {MarkdownPipe} from './markdown-pipe';

@Component({
  selector: 'app-recipe-list-element',
  templateUrl: './recipe-list-element.component.html',
  imports: [
    SlicePipe,
    MarkdownPipe,
    NgForOf
  ],
  styleUrls: ['./recipe-list-element.component.css']
})

export class RecipeListElementComponent {
  @Input() recipe!: Recipe;
  @Output() itemsUpdated = new EventEmitter<void>();
  showDialog = false;

  async onCookRecipe() {
    try {
      const fridgeItems = await getFridgeItemList();

      for (const recipeItem of this.recipe.itemsInFrontendFormat) {
        const fridgeItem = fridgeItems.find(item =>
          item.name === recipeItem.name && item.unit === recipeItem.unit
        );
        if (fridgeItem) {
          const newAmount = fridgeItem.amount - recipeItem.amount;

          if (newAmount > 0) {
            await putItem(fridgeItem._id, fridgeItem.name, newAmount, fridgeItem.unit, "fridge", fridgeItem.expiresAt);
          } else {
            await deleteItem(fridgeItem._id);
          }
        }
      }

      this.itemsUpdated.emit();
      alert('Ingredients successfully deducted from fridge!');
      this.showDialog = false;
    } catch (error) {
      console.error('Error updating items:', error);
      alert('Error updating some ingredients. Please check your fridge.');
    }
  }
}
