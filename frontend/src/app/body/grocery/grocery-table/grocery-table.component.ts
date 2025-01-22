// grocery/grocery-table/grocery-table.component.ts
import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { createItem, getGroceryItemList } from '../../../api/item_api';
import { GroceryListComponent } from '../grocery-list/grocery-list.component';
import { Item } from '../../../api/models/Item';

@Component({
  selector: 'app-grocery-table',
  standalone: true,
  imports: [FormsModule, GroceryListComponent],
  templateUrl: './grocery-table.component.html',
  styleUrls: ['./grocery-table.component.css']
})
export class GroceryTableComponent implements OnInit {
  @Output() itemRemoved = new EventEmitter<string>();
  @Output() fridgeUpdate = new EventEmitter<void>();

  showGroceryDialog = false;
  groceryItem = { name: '', amount: 0, unit: '' };
  groceries: Item[] = [];

  async ngOnInit() {
    await this.loadItems();
  }

  async loadItems() {
    try {
      const response = await getGroceryItemList();
      this.groceries = response;
      console.log("resp:",response);
      console.log("groceries:", this.groceries)
    } catch (error) {
      console.error('Failed to load groceries:', error);
    }
  }

  async submitForm() {
    try {
      await createItem(
        this.groceryItem.name,
        this.groceryItem.amount,
        this.groceryItem.unit,
        'groceryList',
        ''
      );
      await this.loadItems();
      this.fridgeUpdate.emit();
      this.closeDialog();
    } catch (error) {
      console.error('Failed to create item:', error);
      alert('Failed to add item. Please try again.');
    }
  }

  async handleItemRemoved(event: string | void) {
    if (typeof event === 'string') {
      this.groceries = this.groceries.filter(item => item._id !== event);
    }
    await this.loadItems();
    this.itemRemoved.emit(event as string);
  }

  closeDialog() {
    this.showGroceryDialog = false;
    this.groceryItem = { name: '', amount: 0, unit: '' };
  }
}
