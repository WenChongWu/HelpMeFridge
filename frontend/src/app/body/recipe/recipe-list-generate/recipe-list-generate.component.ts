import { Component } from '@angular/core';

@Component({
  selector: 'app-recipe-list-generate',
  templateUrl: './recipe-list-generate.component.html',
  styleUrls: ['./recipe-list-generate.component.css']
})
export class RecipeListGenerateComponent {

  onGenerateClick(): void {
    // Your 'generate' logic goes here
    console.log('Generate button clicked!');
  }

}
