// fridge/fridge-table/fridge-table.component.ts
import {ChangeDetectorRef, Component, EventEmitter, OnInit, Output} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {createItem, getAllowedUnits, getFridgeItemList} from '../../../api/item_api';
import { FridgeListComponent } from '../fridge-list/fridge-list.component';
import { Item } from '../../../api/models/Item';
import {NgForOf} from '@angular/common';

@Component({
  selector: 'app-fridge-table',
  standalone: true,
  imports: [FormsModule, FridgeListComponent, NgForOf],
  templateUrl: './fridge-table.component.html',
  styleUrls: ['./fridge-table.component.css']
})
export class FridgeTableComponent implements OnInit {
  @Output() itemAdded = new EventEmitter<void>();
  showDialog = false;
  fridgeItem = { name: '', amount: 0, unit: '', expiresAt: '' };
  items: Item[] = [];
  allowedUnits: string[] = [];

  constructor(private cdr: ChangeDetectorRef) {}

  async ngOnInit() {
    await this.loadItems();
    await this.loadAllowedUnits();
  }

  async loadAllowedUnits() {
    try {
      const response = await getAllowedUnits();
      this.allowedUnits = response.allowedUnits;
    } catch (error) {
      console.error('Failed to load allowed units:', error);
    }
  }

    async loadItems() {
    try {
      this.items = await getFridgeItemList();
      this.cdr.detectChanges();
      console.log('Fridge items updated:', this.items);
    } catch (error) {
      console.error('Failed to load fridge items:', error);
    }
  }

  async submitForm() {
    try {
      console.log("Expires at: ", this.fridgeItem.expiresAt);
      await createItem(
        this.fridgeItem.name,
        this.fridgeItem.amount,
        this.fridgeItem.unit,
        'fridge',
        this.fridgeItem.expiresAt
      );
      await this.loadItems();
      this.itemAdded.emit();
      this.closeDialog();
    } catch (error) {
      console.error('Failed to create item:', error);
      alert('Failed to add item. Please try again.');
    }
  }

  handleItemRemoved(itemId: string) {
    this.items = this.items.filter(item => item._id !== itemId);
  }

  async handleItemAdded() {
    await this.loadItems();
  }

  closeDialog() {
    this.showDialog = false;
    this.fridgeItem = { name: '', amount: 0, unit: '', expiresAt: '' };
  }
}
