import { Component, Output, Input, ViewChild,AfterViewInit, ElementRef, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-list-item-with-button',
  imports: [],
  templateUrl: './list-item-with-button.component.html',
  styleUrl: './list-item-with-button.component.css'
})
export class ListItemWithButtonComponent implements AfterViewInit {
  //make to a structure with array
  @Input() grocery!: { ingredientName: string; amount: number; unit: string };
  @Output() addToFridgeEvent = new EventEmitter< {ingredientName: string, ingredientAmount: number, ingredientUnit: string, expiryDate: string }>();
  @Output() removeGroceryItemEvent = new EventEmitter<void>();

  ngAfterViewInit() {}

  @ViewChild('dialogAddToFridge') dialogAddToFridge!: ElementRef<HTMLDialogElement>;
  @ViewChild('dateGrocery') dateGrocery !:ElementRef<HTMLInputElement>;

  addToFridge(){
    // add to fridge
  }
}
