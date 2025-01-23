// grocery/grocery-list/grocery-list.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import {NgFor, NgIf} from '@angular/common';
import { ListItemWithButtonComponent } from '../list-item-with-button/list-item-with-button.component';
import { Item } from '../../../api/models/Item';

@Component({
  selector: 'app-grocery-list',
  standalone: true,
  imports: [NgFor, ListItemWithButtonComponent, NgIf],
  templateUrl: './grocery-list.component.html',
  styleUrls: ['./grocery-list.component.css']
})
export class GroceryListComponent {
  @Input() groceries: Item[] = [];
  @Output() itemRemoved = new EventEmitter<string | void>();

  onItemRemoved(event: string | void) {
    this.itemRemoved.emit(event);
  }

  removeGroceryItem(index: number): void {
    this.groceries.splice(index, 1);  // Remove the grocery item at the given index
  }
}
