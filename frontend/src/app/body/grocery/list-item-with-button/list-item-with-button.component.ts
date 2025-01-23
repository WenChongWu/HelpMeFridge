// grocery/list-item-with-button/list-item-with-button.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {createItem, deleteItem, putItem} from '../../../api/item_api';
import { Item } from '../../../api/models/Item';

@Component({
  selector: 'app-list-item-with-button',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './list-item-with-button.component.html',
  styleUrls: ['./list-item-with-button.component.css']
})
export class ListItemWithButtonComponent {
  @Input() grocery!: Item;
  @Output() removeGroceryItemEvent = new EventEmitter<void>();
  @Output() deleteItemEvent = new EventEmitter<string>();
  showDialog = false;
  expiryDate = '';

  async submitAddToFridge() {
    try {
      await putItem(
        this.grocery._id,
        this.grocery.name,
        this.grocery.amount,
        this.grocery.unit,
        'fridge',
        this.expiryDate
      );
      this.removeGroceryItemEvent.emit();
      this.closeDialog();
    } catch (error) {
      console.error('Failed to add item to fridge:', error);
    }
  }

  closeDialog() {
    this.showDialog = false;
    this.expiryDate = '';
  }

  async deleteItem() {
    try {
      await deleteItem(this.grocery._id);
      this.deleteItemEvent.emit(this.grocery._id);
    } catch (error) {
      console.error('Failed to delete item:', error);
    }
  }
}
