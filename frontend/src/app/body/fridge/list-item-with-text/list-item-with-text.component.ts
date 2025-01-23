// fridge/list-item-with-text/list-item-with-text.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { deleteItem } from '../../../api/item_api';
import { DatePipe } from '@angular/common';
import { Item } from '../../../api/models/Item';

@Component({
  selector: 'app-list-item-with-text',
  standalone: true,
  templateUrl: './list-item-with-text.component.html',
  imports: [DatePipe],
  styleUrls: ['./list-item-with-text.component.css']
})
export class ListItemWithTextComponent {
  @Input() item!: Item;
  @Output() deleteItemEvent = new EventEmitter<string>();

  async deleteItem() {
    try {
      await deleteItem(this.item._id);
      this.deleteItemEvent.emit(this.item._id);
    } catch (error) {
      console.error('Failed to delete item:', error);
    }
  }
}
