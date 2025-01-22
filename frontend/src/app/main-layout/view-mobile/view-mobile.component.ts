import { Component, Input } from '@angular/core';
import {FridgeListComponent} from '../body/fridge/fridge-list/fridge-list.component';
import {NgSwitch, NgSwitchCase} from '@angular/common';
import {GroceryListComponent} from '../body/grocery/grocery-list/grocery-list.component';
import {RecipeListComponent} from '../body/recipe/recipe-list/recipe-list.component';

@Component({
  selector: 'app-view-mobile',
  templateUrl: './view-mobile.component.html',
  styleUrls: ['./view-mobile.component.css'],
  imports: [
    FridgeListComponent,
    NgSwitchCase,
    GroceryListComponent,
    RecipeListComponent,
    NgSwitch
  ]
})
export class ViewMobileComponent {
  @Input() selectedSection!: string;
}
