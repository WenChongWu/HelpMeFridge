// recipe-list-element.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RecipeDialogPageComponent } from '../recipe-dialog-page/recipe-dialog-page.component';
@Component({
  selector: 'app-recipe-list-element',
  templateUrl: './recipe-list-element.component.html',
  styleUrls: ['./recipe-list-element.component.css'],
  imports : [RecipeDialogPageComponent]
})
export class RecipeListElementComponent {
  @Input() recipe!: { name: string; ingredients: string[] };

}
