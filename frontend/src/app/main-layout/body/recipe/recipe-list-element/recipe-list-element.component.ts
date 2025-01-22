import { Component, Input, Output, EventEmitter } from '@angular/core';
import {RecipeDialogPageComponent} from '../recipe-dialog-page/recipe-dialog-page.component';
import {Recipe} from '../../../../../api/models/Recipe';
@Component({
  selector: 'app-recipe-list-element',
  templateUrl: './recipe-list-element.component.html',
  styleUrls: ['./recipe-list-element.component.css'],
  imports : [RecipeDialogPageComponent]
})
export class RecipeListElementComponent {
  @Input() recipe!: Recipe;

}
