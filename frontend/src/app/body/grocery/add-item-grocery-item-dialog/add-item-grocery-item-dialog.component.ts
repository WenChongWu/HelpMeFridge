import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-add-item-grocery-item-dialog',
  imports: [],
  templateUrl: './add-item-grocery-item-dialog.component.html',
  styleUrl: './add-item-grocery-item-dialog.component.css'
})
export class AddItemGroceryItemDialogComponent {

  @Input() isOpen: boolean = false;
  @Output() addItemEvent = new EventEmitter<any>();
  @Output() closeEvent = new EventEmitter<void>();

  itemName: string = '';
  unit: string = '';
  amount !: number;

  addItem() {
    const newItem = { itemName: this.itemName, amount: this.amount, unit: this.unit };
    this.addItemEvent.emit(newItem); // Emit the new item to the parent component
    this.closeDialog();
  }

  closeDialog() {
    this.closeEvent.emit(); // Emit an event to close the dialog
  }
  

}
