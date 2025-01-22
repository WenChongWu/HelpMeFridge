// recipe/recipe-table/recipe-table.component.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-recipe-table',
  standalone: true,
  templateUrl: './recipe-table.component.html',
  styleUrls: ['./recipe-table.component.css']
})
export class RecipeTableComponent {
  // Recipe table doesn't need dialog logic
}
