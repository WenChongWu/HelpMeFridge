import { Component, OnInit, Input } from '@angular/core';
import { NgForOf } from '@angular/common';
import { RecipeListElementComponent } from '../recipe-list-element/recipe-list-element.component';

@Component({
  selector: 'app-recipe-list',
  templateUrl: './recipe-list.component.html',
  imports: [
    NgForOf,
    RecipeListElementComponent
  ],
  styleUrls: ['./recipe-list.component.css']
})
export class RecipeListComponent implements OnInit {

  @Input() recipes: { name: string; ingredients: string[] }[] = [];

  ngOnInit(): void {
  }
}
