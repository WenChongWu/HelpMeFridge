import { Component, OnInit } from '@angular/core';
import {NgForOf} from '@angular/common';
import {ListItemWithButtonComponent} from '../list-item-with-button/list-item-with-button.component';
import { SharedServiceGroceryComponent } from '../shared-service-grocery/shared-service-grocery.component';
import { Subscription } from 'rxjs';


@Component({
  selector: 'app-grocery-list',
  imports: [
    NgForOf,
    ListItemWithButtonComponent
  ],
  templateUrl: './grocery-list.component.html',
  styleUrl: './grocery-list.component.css'
})


export class GroceryListComponent implements OnInit  {
  sharedArray: any[] = []; 
  groceries: { ingredientName: string; amount: number; unit: string }[] = [];
  private sharedArraySubscription!: Subscription;

  constructor(private sharedService: SharedServiceGroceryComponent) {}
  ngOnInit(): void {
    this.groceries = [
      { ingredientName: 'Apples', amount: 3, unit: 'pieces' },
      { ingredientName: 'Bananas', amount: 5, unit: 'pieces' },
      { ingredientName: 'Tomatoes', amount: 6, unit: 'pieces' },
      { ingredientName: 'Carrots', amount: 10, unit: 'pieces' },
      { ingredientName: 'Potatoes', amount: 2, unit: 'kg' },
    ]
    this.sharedArraySubscription = this.sharedService.getSharedArrayObservable().subscribe(sharedData => {
      if (sharedData.length > 0) {
        this.processSharedData(sharedData);
      }
    });
  }

  onAddItem(dialogType: string) {
    switch (dialogType) {
      case 'grocery':
        this.openGroceryDialog();
        break;
      case 'fridge':
        this.openFridgeDialog();
        break;
      case 'recipe':
        this.openRecipeDialog();
        break;
      default:
        console.error('Unknown dialog type:', dialogType);
    }
  }

  openGroceryDialog() {
    console.log('Opening Grocery Dialog...');
    // Logic to open Grocery dialog (e.g., MatDialog or a custom modal)
  }

  openFridgeDialog() {
    console.log('Opening Fridge Dialog...');
    // Logic to open Fridge dialog
  }

  openRecipeDialog() {
    console.log('Opening Recipe Dialog...');
    // Logic to open Recipe dialog
  }

  processSharedData(sharedData: any[]) {
    this.groceries.push(...sharedData);
    console.log(this.groceries)
    this.sharedService.clearArray();
  }
  ngOnDestroy() {
    if (this.sharedArraySubscription) {
      this.sharedArraySubscription.unsubscribe();
    }
  }
}
