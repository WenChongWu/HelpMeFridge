// recipe/recipe-dialog-page/recipe-dialog-page.component.ts
import { Component, EventEmitter, Input, Output } from '@angular/core';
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
  @Output() cookRecipeClick = new EventEmitter<void>();
  showDialog = false;

  cookRecipe(): void {
    this.cookRecipeClick.emit();
    this.showDialog = true;
  }

  closeDialog(): void {
    this.showDialog = false;
  }
}
