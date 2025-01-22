// recipe-list.component.ts
import { Component, OnInit, Output } from '@angular/core';
import {NgForOf} from '@angular/common';
import {RecipeListElementComponent} from '../recipe-list-element/recipe-list-element.component';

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
  recipes: { name: string; ingredients: string[] }[] = [];

  ngOnInit(): void {
    this.recipes = [
      { name: 'Spaghetti Bolognese', ingredients: ['Spaghetti', 'Tomato Sauce', 'Ground Beef'] },
      { name: 'Caesar Salad', ingredients: ['Lettuce', 'Croutons', 'Caesar Dressing'] },
      { name: 'Banana Pancakes', ingredients: ['Bananas', 'Eggs', 'Flour'] },
      { name: 'Cheesy Spinach Omelette', ingredients: ['Eggs', 'Spinach', 'Cheese', 'Butter'] },
      { name: 'Carrot and Cheese Fritters', ingredients: ['Carrot', 'Cheese', 'Flour', 'Eggs'] },
    ];
  }


}
