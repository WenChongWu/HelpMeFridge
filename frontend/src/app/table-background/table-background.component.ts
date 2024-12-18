import { Component, Input } from '@angular/core';
import {NgForOf} from '@angular/common';

@Component({
  selector: 'app-table-background',
  templateUrl: './table-background.component.html',
  imports: [
    NgForOf
  ],
  styleUrls: ['./table-background.component.css']
})
export class TableBackgroundComponent {
  @Input() title: string = 'Default Title';
  items = ["asd","bcd"];
}
