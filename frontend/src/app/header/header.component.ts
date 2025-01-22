// header.component.ts
import {Component, inject, Input, model, signal} from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule} from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { FormsModule } from '@angular/forms';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import { ProfileDialogComponent } from '../login/profile-dialog/profile-dialog.component';
import { ProfileMenuComponent } from "../login/profile-menu/profile-menu.component";
import {NgIf} from '@angular/common';
@Component({
  selector: 'app-header',
  imports: [RouterLink,
    MatIconModule,
    MatButtonModule,
    MatToolbarModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    ProfileDialogComponent,
    ProfileMenuComponent, NgIf,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  @Input() isLoggedIn: boolean = false;
}
