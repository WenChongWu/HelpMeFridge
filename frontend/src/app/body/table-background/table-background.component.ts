import { Input,Component, AfterViewInit, ViewChild, ElementRef, viewChild, EventEmitter,Output } from '@angular/core';
//import { AddItemGroceryItemDialogComponent } from '../grocery/add-item-grocery-item-dialog/add-item-grocery-item-dialog.component';
import {NgIf} from '@angular/common';
import { OutletContext } from '@angular/router';
import { SharedServiceGroceryComponent } from '../grocery/shared-service-grocery/shared-service-grocery.component';
import { SharedServiceFridgeComponent } from '../fridge/shared-service-fridge/shared-service-fridge.component';
import {RecipeListGenerateComponent} from '../recipe/recipe-list-generate/recipe-list-generate.component';

@Component({
  selector: 'app-table-background',
  templateUrl: './table-background.component.html',
  imports: [NgIf, RecipeListGenerateComponent],
  styleUrls: ['./table-background.component.css']
})
export class TableBackgroundComponent implements AfterViewInit{

  @Input() title: string = 'Default Title';
  @Input() items = [];
  @Input() dialogType!: string;

  constructor(private sharedService: SharedServiceGroceryComponent, private sharedServiceFridge: SharedServiceFridgeComponent) {}

  ngAfterViewInit() {}

  @ViewChild('nameFridge') nameFridge!: ElementRef<HTMLInputElement>;
  @ViewChild('amountFridge') amountFridge!: ElementRef<HTMLInputElement>;
  @ViewChild('unitFridge') unitFridge!: ElementRef<HTMLInputElement>;
  @ViewChild('dateFridge') dateFridge!: ElementRef<HTMLInputElement>;

  @ViewChild('dialogGrocery') dialogGrocery !: ElementRef<HTMLDialogElement>;
  @ViewChild('dialogFridge') dialogFridge !: ElementRef<HTMLDialogElement>;

  @ViewChild('closeButtonGrocery') closeButtonGrocery !: ElementRef<HTMLElement>;
  @ViewChild('closeFridgeGrocery') closeFridgeGrocery !: ElementRef<HTMLElement>;

  @ViewChild('AddItemButton') addItemButton !: ElementRef<HTMLElement> ;

  @Output() submitGroceryEvent = new EventEmitter<{ ingredientName: string; amount: number; unit: string }>();
  @Output() submitFridgeEvent = new EventEmitter< {ingredientName: string, ingredientAmount: number, ingredientUnit: string, expiryDate: string }>();


  onAddItemClick() : void{

    if (this.dialogType === 'grocery'){
      this.dialogGrocery.nativeElement.showModal();
    }

    else if (this.dialogType === 'fridge'){
      this.dialogFridge.nativeElement.showModal();
    }
  }

  closeGroceryDialog() : void{
    this.dialogGrocery.nativeElement.close();
  }

  closeFridgeDialog() : void{
    this.dialogFridge.nativeElement.close();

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
      (document.getElementById("name") as HTMLInputElement).value = '';
      (document.getElementById("amount") as HTMLInputElement).value = '';
      (document.getElementById("unit") as HTMLInputElement).value = '';
      (document.getElementById("date") as HTMLInputElement).value = '';

      // send item to backend

    }

  }


  submitFridge() : void{



    const tname2 = this.nameFridge.nativeElement.value;
    const tamount2 = this.amountFridge.nativeElement.value;
    const tunit2 = this.unitFridge.nativeElement.value;
    const tDate2 = this.dateFridge.nativeElement.value;

    console.log(tname2);
    console.log(tamount2);
    console.log(tunit2);
    console.log(tDate2);
    console.log(tname2);
    console.log(tamount2);
    console.log(tunit2);
    console.log(tDate2);

    if(tname2){
      console.log("asd");
      const fridgeItem = {ingredientName : tname2, ingredientAmount : parseInt(tamount2,10), ingredientUnit : tunit2, expiryDate : tDate2 };
      this.submitFridgeEvent.emit(fridgeItem);
      this.sharedServiceFridge.addVariables(fridgeItem);
      this.closeFridgeDialog();

      this.amountFridge.nativeElement.value = '';
      this.nameFridge.nativeElement.value   = '';
      this.unitFridge.nativeElement.value   = '';
      this.dateFridge.nativeElement.value   = '';
    }

  }

  /*
  fridgeItem = {
    name: '',
    amount: 0,
    unit: '',
    expiryDate: ''
  };

  submitFridge(): void {



    const { name, amount, unit, expiryDate } = this.fridgeItem;

    if (name && amount && unit && expiryDate) {
      const fridgeItem = {
        ingredientName: name,
        ingredientAmount: amount,
        ingredientUnit: unit,
        expiryDate
      };
      this.submitFridgeEvent.emit(fridgeItem);
      this.sharedServiceFridge.addVariables(fridgeItem);
      this.closeFridgeDialog();
    }
  }

  */



}
