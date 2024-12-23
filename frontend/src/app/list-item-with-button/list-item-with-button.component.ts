import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-list-item-with-button',
  imports: [], 
  templateUrl: './list-item-with-button.component.html',
  styleUrl: './list-item-with-button.component.css'
})
export class ListItemWithButtonComponent {

  //make to a structure with array
 
  @Input() ingredientName !: string;
  @Input() amount !: string;
  @Input() unit !: string;

  addToFridge(){

    //this method adds the item to the fridge
    //removes the item from the grocery list


  }
}
