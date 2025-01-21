//<<<<<<< frontend/src/app/body/grocery/list-item-with-button/list-item-with-button.component.ts
//import { Component, Input,Output, ViewChild , ElementRef, EventEmitter} from '@angular/core';
//=======
import { Component, Output, Input, ViewChild,AfterViewInit, ElementRef, viewChild, EventEmitter } from '@angular/core';
import { SharedServiceAddItemToFridgeComponent } from '../../fridge/shared-service-add-item-to-fridge/shared-service-add-item-to-fridge.component';
//>>>>>>> frontend/src/app/body/grocery/list-item-with-button/list-item-with-button.component.ts

@Component({
  selector: 'app-list-item-with-button',
  imports: [],
  templateUrl: './list-item-with-button.component.html',
  styleUrl: './list-item-with-button.component.css'
})
export class ListItemWithButtonComponent implements AfterViewInit {

  constructor (private sharedServiceAddToFridge: SharedServiceAddItemToFridgeComponent){}  

  //make to a structure with array
  @Input() grocery!: { ingredientName: string; amount: number; unit: string };
  @Output() removeGroceryItemEvent = new EventEmitter<void>();
  @Output() addToFridgeEvent = new EventEmitter< {ingredientName: string, ingredientAmount: number, ingredientUnit: string, expiryDate: string }>();
  @ViewChild('dialogAddToFridge') dialogAddToFridge!: ElementRef<HTMLDialogElement>;
  @ViewChild('dateGrocery') dateGrocery !:ElementRef<HTMLInputElement>;

    ngAfterViewInit() {}

    addToFridge(){


      this.dialogAddToFridge.nativeElement.showModal();
    }

    submitAddToFridge() : void{

      const date = this.dateGrocery.nativeElement.value;

      if (date){

        const fridgeItem = {ingredientName : this.grocery.ingredientName, ingredientAmount: this.grocery.amount, ingredientUnit: this.grocery.unit, expiryDate : date};
        this.addToFridgeEvent.emit(fridgeItem);
        this.sharedServiceAddToFridge.addVariables(fridgeItem);
        this.dateGrocery.nativeElement.value = '';
        this.closeAddToFridgeDialog();
        this.removeGroceryItemEvent.emit();

        
      }

    }

    closeAddToFridgeDialog() : void{
      
      this.dialogAddToFridge.nativeElement.close();

    }

    removeItemGrocery(){
      this.removeGroceryItemEvent.emit();
    }


}
