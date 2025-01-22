// fridge/fridge-table/fridge-table.component.ts
import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SharedServiceFridgeComponent } from '../shared-service-fridge/shared-service-fridge.component';

@Component({
  selector: 'app-fridge-table',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './fridge-table.component.html',
  styleUrls: ['./fridge-table.component.css']
})
export class FridgeTableComponent {
  @Output() submitFridgeEvent = new EventEmitter<{
    ingredientName: string,
    ingredientAmount: number,
    ingredientUnit: string,
    expiryDate: string
  }>();

  showDialog = false;
  fridgeItem = {
    name: '',
    amount: 0,
    unit: '',
    expiryDate: ''
  };

  constructor(private sharedService: SharedServiceFridgeComponent) {}

  openDialog() { this.showDialog = true; }
  closeDialog() { this.showDialog = false; }

  submitForm() {
    if (this.fridgeItem.name && this.fridgeItem.amount && this.fridgeItem.unit && this.fridgeItem.expiryDate) {
      const item = {
        ingredientName: this.fridgeItem.name,
        ingredientAmount: this.fridgeItem.amount,
        ingredientUnit: this.fridgeItem.unit,
        expiryDate: this.fridgeItem.expiryDate
      };
      this.submitFridgeEvent.emit(item);
      this.sharedService.addVariables(item);
      this.closeDialog();
    }
  }
}
