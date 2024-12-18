import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { TableBackgroundComponent} from './table-background/table-background.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,HeaderComponent,TableBackgroundComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'HelpMeFridge';
}
