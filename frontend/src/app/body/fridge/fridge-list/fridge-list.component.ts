import {Component, OnInit} from '@angular/core';
import {NgForOf} from '@angular/common';
import { ListItemWithTextComponent } from '../list-item-with-text/list-item-with-text.component';

@Component({
  selector: 'app-fridge-list',
  imports: [NgForOf, ListItemWithTextComponent],
  templateUrl: './fridge-list.component.html',
  styleUrl: './fridge-list.component.css'
})
export class FridgeListComponent implements OnInit  {
  items: { ingredientName: string, ingredientAmount: number, ingredientUnit: string, expiryDate: string }[] = [];

  ngOnInit(): void {
    this.items = [
      { ingredientName: 'Milk', ingredientAmount: 1, ingredientUnit: 'litre', expiryDate: '2021-12-01' },
      { ingredientName: 'Eggs', ingredientAmount: 6, ingredientUnit: 'pieces', expiryDate: '2021-12-05' },
      { ingredientName: 'Cheese', ingredientAmount: 200, ingredientUnit: 'grams', expiryDate: '2021-12-10' },
      { ingredientName: 'Butter', ingredientAmount: 250, ingredientUnit: 'grams', expiryDate: '2021-12-15' },
      { ingredientName: 'Bread', ingredientAmount: 1, ingredientUnit: 'loaf', expiryDate: '2021-12-20' },
    ]
  }
}
