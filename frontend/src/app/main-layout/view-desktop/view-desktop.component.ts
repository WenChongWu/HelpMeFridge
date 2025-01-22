import { Component } from '@angular/core';
import {GroceryListComponent} from '../body/grocery/grocery-list/grocery-list.component';
import {FridgeListComponent} from '../body/fridge/fridge-list/fridge-list.component';
import {RecipeListComponent} from '../body/recipe/recipe-list/recipe-list.component';

@Component({
  selector: 'app-view-desktop',
  templateUrl: './view-desktop.component.html',
  styleUrls: ['./view-desktop.component.css'],
  imports: [
    GroceryListComponent,
    FridgeListComponent,
    RecipeListComponent
  ]
})
export class ViewDesktopComponent {}
