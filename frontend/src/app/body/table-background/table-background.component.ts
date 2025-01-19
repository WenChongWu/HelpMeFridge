import { Input,Component, AfterViewInit, ViewChild, ElementRef, viewChild, EventEmitter,Output } from '@angular/core';
import { AddItemGroceryItemDialogComponent } from '../grocery/add-item-grocery-item-dialog/add-item-grocery-item-dialog.component';
import {NgIf} from '@angular/common';
import { OutletContext } from '@angular/router';
import { SharedServiceGroceryComponent } from '../grocery/shared-service-grocery/shared-service-grocery.component';
@Component({
  selector: 'app-table-background',
  templateUrl: './table-background.component.html',
  imports: [AddItemGroceryItemDialogComponent, NgIf ],
  styleUrls: ['./table-background.component.css']
})
export class TableBackgroundComponent {

  @Input() title: string = 'Default Title';
  @Input() items = [];
  @Input() dialogType!: string;

  constructor(private sharedService: SharedServiceGroceryComponent) {}

  @ViewChild('dialogGrocery') dialogGrocery !: ElementRef<HTMLDialogElement>;
  @ViewChild('closeButtonGrocery') closeButtonGrocery !: ElementRef<HTMLElement>;
  @ViewChild('AddItemButton') addItemButton !: ElementRef<HTMLElement> ;

  @Output() submitGroceryEvent = new EventEmitter<{ ingredientName: string; amount: number; unit: string }>();

  onAddItemClick() : void{

    if (this.dialogType === 'grocery'){
      this.dialogGrocery.nativeElement.showModal();
    }


  }

  closeGroceryDialog() : void{
    this.dialogGrocery.nativeElement.close();

  }

  submitGrocery() : void{

    const tname = (document.getElementById("name") as HTMLInputElement)?.value;
    const tamount = (document.getElementById("amount") as HTMLInputElement)?.value;
    const tunit = (document.getElementById("unit") as HTMLInputElement)?.value;


    if(tamount && tunit && tname){
      const groceryItem = {ingredientName : tname, amount : parseInt(tamount,10), unit : tunit};
      this.submitGroceryEvent.emit(groceryItem);
      this.sharedService.addVariables(groceryItem);
      this.dialogGrocery.nativeElement.close();

      // send item to backend

    }



  }




}
