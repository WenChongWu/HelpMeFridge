import { Component, Input} from '@angular/core';

@Component({
  selector: 'app-list-item-with-text',
  imports: [],
  templateUrl: './list-item-with-text.component.html',
  styleUrl: './list-item-with-text.component.css'
})

export class ListItemWithTextComponent {

  @Input() ingredientName !: string;
  @Input() ingredientAmount !: string;
  @Input() ingredientUnit !: string;
  @Input() expiryDate !: string;


}
