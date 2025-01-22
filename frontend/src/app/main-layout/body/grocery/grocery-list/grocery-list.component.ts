import { Component } from '@angular/core';
import {TableBackgroundComponent} from '../../table-background/table-background.component';
import {ListItemWithButtonComponent} from '../list-item-with-button/list-item-with-button.component';

@Component({
  selector: 'app-grocery-list',
  templateUrl: './grocery-list.component.html',
  styleUrls: ['./grocery-list.component.css', '../../shared/button-container.component.css'],
  imports: [
    TableBackgroundComponent,
    ListItemWithButtonComponent
  ]
})
export class GroceryListComponent {
  groceries = [
    { ingredientName: 'Apples', amount: 3, unit: 'pieces' },
    { ingredientName: 'Bananas', amount: 5, unit: 'pieces' },
  ];

  addGroceryItem() {
    // Logic to add a grocery item
    console.log('Add grocery item');
  }

  removeGroceryItem(index: number) {
    this.groceries.splice(index, 1);
  }
}
