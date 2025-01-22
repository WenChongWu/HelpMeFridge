// app.component.ts
import {Component, ViewChild} from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { NgIf } from '@angular/common';
import {getAuthToken} from './api/user_api';
import {GroceryTableComponent} from './body/grocery/grocery-table/grocery-table.component';
import {GroceryListComponent} from './body/grocery/grocery-list/grocery-list.component';
import {FridgeTableComponent} from './body/fridge/fridge-table/fridge-table.component';
import {FridgeListComponent} from './body/fridge/fridge-list/fridge-list.component';
import {RecipeTableComponent} from './body/recipe/recipe-table/recipe-table.component';
import {RecipeListComponent} from './body/recipe/recipe-list/recipe-list.component';
import {StartPageComponent} from './start-page/start-page.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    NgIf,
    GroceryTableComponent,
    GroceryListComponent,
    FridgeTableComponent,
    FridgeListComponent,
    RecipeTableComponent,
    RecipeListComponent,
    StartPageComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  @ViewChild(GroceryTableComponent) groceryTableComponent?: GroceryTableComponent;
  @ViewChild(FridgeTableComponent) fridgeTableComponent?: FridgeTableComponent;

  title = 'HelpMeFridge';
  token = getAuthToken() || '';
  isLogged = !!this.token;
  selectedTab: string = 'grocery';

  selectTab(tab: string): void {
    this.selectedTab = tab;
  }

  handleFridgeUpdate() {
    console.log('Fridge updated');
    this.groceryTableComponent?.loadItems();
    this.fridgeTableComponent?.loadItems();
  }
}
