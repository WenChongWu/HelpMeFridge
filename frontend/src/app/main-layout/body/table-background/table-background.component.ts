import { Component, Input, TemplateRef } from '@angular/core';
import { NgForOf, NgTemplateOutlet} from '@angular/common';

@Component({
  selector: 'app-table-background',
  templateUrl: './table-background.component.html',
  styleUrls: ['./table-background.component.css'],
  imports: [
    NgTemplateOutlet,
    NgForOf
  ]
})
export class TableBackgroundComponent {
  @Input() title: string = 'Default Title';
  @Input() buttonTemplate!: TemplateRef<any>;
  @Input() listData: any[] = [];
  @Input() listElementTemplate!: TemplateRef<any>;
}
