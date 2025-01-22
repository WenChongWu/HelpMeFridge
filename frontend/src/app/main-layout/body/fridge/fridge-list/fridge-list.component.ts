import {Component, ViewEncapsulation} from '@angular/core';
import {TableBackgroundComponent} from '../../table-background/table-background.component';
import {ListItemWithTextComponent} from '../list-item-with-text/list-item-with-text.component';

@Component({
  selector: 'app-fridge-list',
  templateUrl: './fridge-list.component.html',
  styleUrls: ['./fridge-list.component.css', '../../shared/button-container.component.css'],
  encapsulation: ViewEncapsulation.None,
  imports: [
    TableBackgroundComponent,
    ListItemWithTextComponent
  ]
})
export class FridgeListComponent {
  fridgeItems = [
    { ingredientName: 'Milk', ingredientAmount: 1, ingredientUnit: 'litre', expiryDate: '2023-01-30' },
    { ingredientName: 'Cheese', ingredientAmount: 200, ingredientUnit: 'grams', expiryDate: '2023-02-10' },
  ];

  addFridgeItem() {
    console.log('Add fridge item');
  }
}
