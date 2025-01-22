// grocery/grocery-table/grocery-table.component.ts
import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SharedServiceGroceryComponent } from '../shared-service-grocery/shared-service-grocery.component';

@Component({
  selector: 'app-grocery-table',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './grocery-table.component.html',
  styleUrls: ['./grocery-table.component.css']
})
export class GroceryTableComponent {
  @Output() submitGroceryEvent = new EventEmitter<{
    ingredientName: string,
    amount: number,
    unit: string
  }>();

  showDialog = false;
  groceryItem = {
    name: '',
    amount: 0,
    unit: ''
  };

  constructor(private sharedService: SharedServiceGroceryComponent) {}

  openDialog() { this.showDialog = true; }
  closeDialog() { this.showDialog = false; }

  submitForm() {
    if (this.groceryItem.name && this.groceryItem.amount && this.groceryItem.unit) {
      const item = {
        ingredientName: this.groceryItem.name,
        amount: this.groceryItem.amount,
        unit: this.groceryItem.unit
      };
      this.submitGroceryEvent.emit(item);
      this.sharedService.addVariables(item);
      this.closeDialog();
    }
  }
}
