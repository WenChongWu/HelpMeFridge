import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-recipe-list-element',
  templateUrl: './recipe-list-element.component.html',
  styleUrls: ['./recipe-list-element.component.css']
})
export class RecipeListElementComponent {
  @Input() recipe!: { name: string; ingredients: string[] };

  cookRecipe() {
    console.log(`Cooking ${this.recipe.name}...`);
  }
}
