// recipe/recipe-list-element/recipe-list-element.component.ts
import { Component, Input } from '@angular/core';
import { Recipe } from '../../../api/models/Recipe';
import {NgForOf, SlicePipe} from '@angular/common';
import {MarkdownPipe} from './markdown-pipe';

@Component({
  selector: 'app-recipe-list-element',
  standalone: true,
  templateUrl: './recipe-list-element.component.html',
  imports: [
    SlicePipe,
    MarkdownPipe,
    NgForOf
  ],
  styleUrls: ['./recipe-list-element.component.css']
})
export class RecipeListElementComponent {
  @Input() recipe!: Recipe;
  showDialog = false;
}
