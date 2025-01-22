// fridge/fridge-list/fridge-list.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { ListItemWithTextComponent } from '../list-item-with-text/list-item-with-text.component';
import { Item } from '../../../api/models/Item';

@Component({
  selector: 'app-fridge-list',
  standalone: true,
  imports: [NgFor, ListItemWithTextComponent, NgIf],
  templateUrl: './fridge-list.component.html',
  styleUrls: ['./fridge-list.component.css']
})
export class FridgeListComponent {
  @Input() items: Item[] = [];
  @Output() itemRemoved = new EventEmitter<string>();
}
