import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { TableBackgroundComponent} from './table-background/table-background.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,HeaderComponent,TableBackgroundComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'HelpMeFridge';
  recipes = [
    { name: 'Cheesy Spinach Omelette', ingredients: ['Eggs', 'Spinach', 'Cheese', 'Butter'] },
    { name: 'Carrot and Cheese Fritters', ingredients: ['Chicken', 'Tortillas', 'Avocado', 'Salsa'] },
  ];
}
