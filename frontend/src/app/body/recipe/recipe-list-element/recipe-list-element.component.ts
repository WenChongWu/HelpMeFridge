// recipe/recipe-list-element/recipe-list-element.component.ts
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-recipe-list-element',
  standalone: true,
  templateUrl: './recipe-list-element.component.html',
  styleUrls: ['./recipe-list-element.component.css']
})
export class RecipeListElementComponent {
  @Input() recipe!: {
    name: string;
    ingredients: string[];
    description: string;
  };
  showDialog = false;
}
