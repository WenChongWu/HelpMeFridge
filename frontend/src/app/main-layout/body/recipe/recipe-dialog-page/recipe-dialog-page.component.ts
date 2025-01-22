import { Component, EventEmitter, Input, Output, ElementRef, AfterViewInit, ViewChild } from '@angular/core';
import {NgForOf} from '@angular/common';
import {Recipe} from '../../../../../api/models/Recipe';

@Component({
  selector: 'app-recipe-dialog-page',
  imports: [NgForOf],
  templateUrl: './recipe-dialog-page.component.html',
  styleUrl: './recipe-dialog-page.component.css'
})

export class RecipeDialogPageComponent {

  //what if i dont add this
  @Output() cookRecipeClick = new EventEmitter<void>();
  @Input() recipe!: Recipe;

  @ViewChild('dialog') dialogRef!: ElementRef<HTMLDialogElement>;
  @ViewChild('openButton') openButtonRef!: ElementRef<HTMLElement>;
  @ViewChild('closeButton') closeButtonRef!: ElementRef<HTMLElement>;


  cookRecipe(): void {
    this.cookRecipeClick.emit();
  }

  ngAfterViewInit() {
    const dialog = this.dialogRef.nativeElement;
    const openButton = this.openButtonRef.nativeElement;
    const closeButton = this.closeButtonRef.nativeElement;

    openButton.addEventListener('click', () => dialog.showModal());
    closeButton.addEventListener('click', () => dialog.close());
  }



}
