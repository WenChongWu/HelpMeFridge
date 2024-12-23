import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
<<<<<<< frontend/src/app/app.component.ts
import { ListItemWithButtonComponent } from './list-item-with-button/list-item-with-button.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ListItemWithButtonComponent],
=======
import { HeaderComponent } from './header/header.component';
import {TableBackgroundComponent} from './body/table-background/table-background.component';
import {GroceryListComponent} from './body/grocery/grocery-list/grocery-list.component';
import {FridgeListComponent} from './body/fridge/fridge-list/fridge-list.component';
import {RecipeListComponent} from './body/recipe/recipe-list/recipe-list.component';
import { ListItemWithButtonComponent } from './list-item-with-button/list-item-with-button.component';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, TableBackgroundComponent, GroceryListComponent, FridgeListComponent, RecipeListComponent, ListItemWithButtonComponent],
>>>>>>> frontend/src/app/app.component.ts
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'HelpMeFridge';
<<<<<<< frontend/src/app/app.component.ts

=======
>>>>>>> frontend/src/app/app.component.ts
}
