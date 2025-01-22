import { Component, OnInit } from '@angular/core';
import {NgForOf} from '@angular/common';
import {ListItemWithButtonComponent} from '../list-item-with-button/list-item-with-button.component';
import { SharedServiceGroceryComponent } from '../shared-service-grocery/shared-service-grocery.component';
import { Subscription } from 'rxjs';
import { SharedServiceAddItemToFridgeComponent } from '../../fridge/shared-service-add-item-to-fridge/shared-service-add-item-to-fridge.component';
import {getGroceryItemList} from '../../../api/item_api';
import {groceryItemListResp} from '../../../api/models/Item';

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

  constructor(private sharedService: SharedServiceGroceryComponent){}//, private sharedServiceAddToFridge:  SharedServiceAddItemToFridgeComponent) {}
  async ngOnInit(): Promise<void> {
    const response: groceryItemListResp = await getGroceryItemList();
    console.log(response)
    if (response && response.items) {
      this.groceries = response.items.map(item => ({
        ingredientName: item.id,
        amount: item.amount,
        unit: item.unit
      }));
    }

    this.sharedArraySubscription = this.sharedService.getSharedArrayObservable().subscribe(sharedData => {
      if (sharedData.length > 0) {
        this.processSharedData(sharedData);
      }
    });
  }


  removeGroceryItem(index: number): void {
    this.groceries.splice(index, 1); // Remove the item at the given index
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
