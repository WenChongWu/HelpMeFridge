import { Component } from '@angular/core';
import { Subject } from 'rxjs';
import { Injectable } from '@angular/core';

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
  
  
    addVariables(fridgeItem: { ingredientName: string, ingredientAmount: number, ingredientUnit: string, expiryDate: string }) {
      this.sharedArray.push(fridgeItem);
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
