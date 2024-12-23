import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-table-background',
  templateUrl: './table-background.component.html',
  imports: [],
  styleUrls: ['./table-background.component.css']
})
export class TableBackgroundComponent {
  @Input() title: string = 'Default Title';
  @Input() items = [];
}
