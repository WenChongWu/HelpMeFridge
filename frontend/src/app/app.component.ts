// app.component.ts
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { FridgeListComponent } from './body/fridge/fridge-list/fridge-list.component';
import { RecipeListComponent } from './body/recipe/recipe-list/recipe-list.component';
import { GroceryListComponent } from "./body/grocery/grocery-list/grocery-list.component";
import { StartPageComponent } from "./start-page/start-page.component";
import { getAuthToken } from './api/user_api';
import { NgIf } from '@angular/common';
import {GroceryTableComponent} from './body/grocery/grocery-table/grocery-table.component';
import {FridgeTableComponent} from './body/fridge/fridge-table/fridge-table.component';
import {RecipeTableComponent} from './body/recipe/recipe-table/recipe-table.component';

// Remove TableBackgroundComponent import

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    HeaderComponent,
    GroceryListComponent,
    FridgeListComponent,
    RecipeListComponent,
    StartPageComponent,
    NgIf,
    GroceryTableComponent,
    FridgeTableComponent,
    RecipeTableComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'HelpMeFridge';
  token = getAuthToken() || '';
  isLogged = !!this.token;
  selectedTab: string = 'grocery';

  selectTab(tab: string): void {
    this.selectedTab = tab;
  }
}
