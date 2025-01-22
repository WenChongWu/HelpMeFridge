//app.component.ts
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { TableBackgroundComponent } from './body/table-background/table-background.component';
import { FridgeListComponent } from './body/fridge/fridge-list/fridge-list.component';
import { RecipeListComponent } from './body/recipe/recipe-list/recipe-list.component';
import {GroceryListComponent} from "./body/grocery/grocery-list/grocery-list.component";
import { StartPageComponent } from "./start-page/start-page.component";
import { getAuthToken } from './api/user_api';

//import ngif
import { NgIf } from '@angular/common';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
    HeaderComponent,
    TableBackgroundComponent,
    GroceryListComponent,
    FridgeListComponent,
    RecipeListComponent,
    StartPageComponent,
    NgIf
    ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'HelpMeFridge';
  token = getAuthToken() || '';
  isLogged = !!this.token;

  selectedTab: string = 'grocery'; // Standardmäßig "Grocery List" anzeigen

  // Wechselt die Ansicht basierend auf der Tab-Auswahl
  selectTab(tab: string): void {
    this.selectedTab = tab;
  }
}
