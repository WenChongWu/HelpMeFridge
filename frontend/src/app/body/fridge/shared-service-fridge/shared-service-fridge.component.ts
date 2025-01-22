// shared-service-fridge.component.ts
import { Component } from '@angular/core';
import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';


@Injectable({
  providedIn: 'root'
})

@Component({
  selector: 'app-shared-service-fridge',
  imports: [],
  templateUrl: './shared-service-fridge.component.html',
  styleUrl: './shared-service-fridge.component.css'
})
export class SharedServiceFridgeComponent {
  sharedArray: any[] = [];
  private sharedArraySubject = new Subject<any[]>();


  addVariables(groceryItem: { ingredientName: string, ingredientAmount: number, ingredientUnit: string, expiryDate: string }) {
    this.sharedArray.push(groceryItem);
    this.sharedArraySubject.next([...this.sharedArray]); //creates new array, emits the sharedArray to all subscribers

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
