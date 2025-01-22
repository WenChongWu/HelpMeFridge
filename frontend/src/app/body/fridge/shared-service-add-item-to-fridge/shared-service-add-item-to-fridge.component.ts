// shared-service-add-item-to-fridge.component.ts
import { Component } from '@angular/core';
import { Subject } from 'rxjs';
import { Injectable } from '@angular/core';
import {createItem} from '../../../api/item_api';

@Injectable({
  providedIn: 'root', // Make it available application-wide
})

@Component({
  selector: 'app-shared-service-add-item-to-fridge',
  imports: [],
  templateUrl: './shared-service-add-item-to-fridge.component.html',
  styleUrl: './shared-service-add-item-to-fridge.component.css'
})
export class SharedServiceAddItemToFridgeComponent {

    sharedArray: any[] = [];
    private sharedArraySubject = new Subject<any[]>();


    async addVariables(fridgeItem: { ingredientName: string, ingredientAmount: number, ingredientUnit: string, expiryDate: string }) {
      try {
        await createItem(fridgeItem.ingredientName, fridgeItem.ingredientAmount, fridgeItem.ingredientUnit, fridgeItem.expiryDate, "fridge");
        this.sharedArray.push(fridgeItem);
        this.sharedArraySubject.next([...this.sharedArray]); //creates new array, emits the sharedArray to all subscribers
      }catch (error) {
        console.error(error);
      }
    }

    getArray() {
      return [...this.sharedArray];
    }

    clearArray() {
      this.sharedArray = [];
      this.sharedArraySubject.next([...this.sharedArray]);
    }

    getSharedArrayObservable() {
      return this.sharedArraySubject.asObservable();
    }


}
