// recipe/recipe-list/recipe-list.component.ts
import { Component, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { RecipeListElementComponent } from '../recipe-list-element/recipe-list-element.component';
import { RecipeTableComponent } from '../recipe-table/recipe-table.component';

@Component({
  selector: 'app-recipe-list',
  standalone: true,
  imports: [NgFor, RecipeListElementComponent, RecipeTableComponent],
  templateUrl: './recipe-list.component.html',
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
