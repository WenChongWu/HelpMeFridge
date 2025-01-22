// shared-service-grocery.component.ts
import { Component } from '@angular/core';
import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import {HttpClient} from '@angular/common/http';
import {createItem} from '../../../api/item_api';

@Injectable({
  providedIn: 'root'
})

@Component({
  selector: 'app-shared-service-grocery',
  imports: [],
  templateUrl: './shared-service-grocery.component.html',
  styleUrl: './shared-service-grocery.component.css'
})


export class SharedServiceGroceryComponent {
  sharedArray: any[] = [];
  private sharedArraySubject = new Subject<any[]>();

  async addVariables(groceryItem: { ingredientName: string; amount: number; unit: string }) {
    await createItem(groceryItem.ingredientName, groceryItem.amount, groceryItem.unit, "", "grocery");
    this.sharedArray.push(groceryItem);
    this.sharedArraySubject.next([...this.sharedArray]);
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
