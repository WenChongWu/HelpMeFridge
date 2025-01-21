import { Component, Input, Output, EventEmitter} from '@angular/core';

@Component({
  selector: 'app-list-item-with-text',
  imports: [],
  templateUrl: './list-item-with-text.component.html',
  styleUrl: './list-item-with-text.component.css'
})

export class ListItemWithTextComponent {

  @Input() item !: { ingredientName: string, ingredientAmount: number, ingredientUnit: string, expiryDate: string };
  @Output() removeFridgeItemEvent = new EventEmitter<void>();
  
  removeItemFridge() {
    this.removeFridgeItemEvent.emit();

  }

}
