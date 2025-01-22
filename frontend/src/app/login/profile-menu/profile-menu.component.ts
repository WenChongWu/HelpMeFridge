// profile-menu.component.ts
import { Component, HostListener } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

// import ngif and ngfor
import { NgIf } from '@angular/common';
import { NgForOf } from '@angular/common';

import { deleteAuthToken } from '../../api/user_api';
@Component({
  selector: 'app-profile-menu',
  templateUrl: './profile-menu.component.html',
  styleUrls: ['./profile-menu.component.css'],
  imports: [MatIcon, NgIf, NgForOf],
})
export class ProfileMenuComponent {

  user: { username: string; email: string } = {username: 'maxmustermann', email: 'maxmustermann@gmail.com'};
  isMenuVisible: boolean = false;

  toggleMenu(): void {
    this.isMenuVisible = !this.isMenuVisible;
  }

  @HostListener('document:click', ['$event'])
  closeMenuOnClickOutside(event: Event): void {
    const target = event.target as HTMLElement;
    const menu = document.querySelector('.popup-menu');
    const icon = document.querySelector('.profile-icon');

    if (menu && icon && !menu.contains(target) && !icon.contains(target)) {
      this.isMenuVisible = false;
    }
  }

  logout(): void {
    deleteAuthToken();
    window.location.reload();
  }
}
