import { Input,Component, AfterViewInit, ViewChild, ElementRef, viewChild } from '@angular/core';
import { AddItemGroceryItemDialogComponent } from '../grocery/add-item-grocery-item-dialog/add-item-grocery-item-dialog.component';
import {NgIf} from '@angular/common';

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

  @ViewChild('dialogGrocery') dialogGrocery !: ElementRef<HTMLDialogElement>;
  @ViewChild('closeButtonGrocery') closeButtonGrocery !: ElementRef<HTMLElement>; 

  @ViewChild('AddItemButton') addItemButton !: ElementRef<HTMLElement> ;

  onAddItemClick() : void{

    if (this.dialogType === 'grocery'){
      this.dialogGrocery.nativeElement.showModal();
    }


  }

  closeGroceryDialog() : void{
    this.dialogGrocery.nativeElement.close();

  }
  
  submitGrocery() : void{

    const tname = document.getElementById("name")?.innerText;
    const tamount = document.getElementById("amount")?.innerText;
    const tunit = document.getElementById("unit")?.innerText;

    const groceryItem = {name : tname, amount : tamount, unit : tunit};



    this.dialogGrocery.nativeElement.close();

  }
 
 


}
