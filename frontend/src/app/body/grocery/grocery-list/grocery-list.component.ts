import { Component, OnInit } from '@angular/core';
import {NgForOf} from '@angular/common';
import {ListItemWithButtonComponent} from '../list-item-with-button/list-item-with-button.component';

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
  groceries: { ingredientName: string; amount: number; unit: string }[] = [];

  ngOnInit(): void {
    this.groceries = [
      { ingredientName: 'Apples', amount: 3, unit: 'pieces' },
      { ingredientName: 'Bananas', amount: 5, unit: 'pieces' },
      { ingredientName: 'Tomatoes', amount: 6, unit: 'pieces' },
      { ingredientName: 'Carrots', amount: 10, unit: 'pieces' },
      { ingredientName: 'Potatoes', amount: 2, unit: 'kg' },
    ]
  }
}
