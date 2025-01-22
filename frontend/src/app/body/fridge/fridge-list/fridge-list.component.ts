// fridge/fridge-list/fridge-list.component.ts
import { Component, OnInit } from '@angular/core';
import { ListItemWithTextComponent } from '../list-item-with-text/list-item-with-text.component';
import { SharedServiceFridgeComponent } from '../shared-service-fridge/shared-service-fridge.component';
import { SharedServiceAddItemToFridgeComponent } from '../shared-service-add-item-to-fridge/shared-service-add-item-to-fridge.component';
import { NgFor } from '@angular/common';
import { FridgeTableComponent } from '../fridge-table/fridge-table.component';
import {Subscription} from 'rxjs';

@Component({
  selector: 'app-fridge-list',
  standalone: true,
  imports: [NgFor, ListItemWithTextComponent, FridgeTableComponent],
  templateUrl: './fridge-list.component.html',
  styleUrls: ['./fridge-list.component.css']
})
export class FridgeListComponent implements OnInit {
  items: { ingredientName: string, ingredientAmount: number, ingredientUnit: string, expiryDate: string }[] = [];

  sharedArray: any[] = [];
  private sharedArraySubscription!: Subscription;

  sharedArrayAddToFridge : any[] = [];
  private sharedArraySubscriptionAddToFridge !: Subscription;

  constructor(private sharedService: SharedServiceFridgeComponent, private sharedServiceAddToFridge : SharedServiceAddItemToFridgeComponent) {}

  ngOnInit(): void {
    this.items = [
      { ingredientName: 'Milk', ingredientAmount: 1, ingredientUnit: 'litre', expiryDate: '2021-12-01' },
      { ingredientName: 'Eggs', ingredientAmount: 6, ingredientUnit: 'pieces', expiryDate: '2021-12-05' },
      { ingredientName: 'Cheese', ingredientAmount: 200, ingredientUnit: 'grams', expiryDate: '2021-12-10' },
      { ingredientName: 'Butter', ingredientAmount: 250, ingredientUnit: 'grams', expiryDate: '2021-12-15' },
      { ingredientName: 'Bread', ingredientAmount: 1, ingredientUnit: 'loaf', expiryDate: '2021-12-20' },
    ]

    this.sharedArraySubscription = this.sharedService.getSharedArrayObservable().subscribe(sharedData =>
      {
        if (sharedData.length > 0) {
          this.processSharedData(sharedData);
        }
      }
    );

    this.sharedArraySubscriptionAddToFridge = this.sharedServiceAddToFridge.getSharedArrayObservable().subscribe(sharedData =>
    {
      if (sharedData.length > 0) {
        this.processSharedDataAddToFridge(sharedData);
      }
    }
    )


  }

  processSharedData(sharedData: any[]) {
    this.items.push(...sharedData);
    this.sharedService.clearArray();
  }

  processSharedDataAddToFridge(sharedData: any[]) {
    this.items.push(...sharedData);
    this.sharedServiceAddToFridge.clearArray();
  }

  ngOnDestroy() {
    if (this.sharedArraySubscription) {
      this.sharedArraySubscription.unsubscribe();
    }

    if (this.sharedArraySubscriptionAddToFridge){
      this.sharedArraySubscriptionAddToFridge.unsubscribe();
    }
  }

}
