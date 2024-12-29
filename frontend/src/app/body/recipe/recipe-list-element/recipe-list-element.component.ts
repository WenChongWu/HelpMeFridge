import { Component, Input } from '@angular/core';
import { RecipeDialogPageComponent } from '../recipe-dialog-page/recipe-dialog-page.component';
@Component({
  selector: 'app-recipe-list-element',
  templateUrl: './recipe-list-element.component.html',
  imports : [RecipeDialogPageComponent],
  styleUrls: ['./recipe-list-element.component.css']
})
export class RecipeListElementComponent {
  @Input() recipe!: { name: string; ingredients: string[] };

  cookRecipe() {
    console.log(`Cooking ${this.recipe.name}...`);
  }
}
