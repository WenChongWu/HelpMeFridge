import { Component, HostListener } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { NgIf } from '@angular/common';
import {AuthService} from '../../../../api/auth.service';

@Component({
  selector: 'app-profile-menu',
  templateUrl: './profile-menu.component.html',
  styleUrls: ['./profile-menu.component.css'],
  imports: [MatIcon, NgIf],
})
export class ProfileMenuComponent {


  user: { username: string; email: string } = {username: 'maxmustermann', email: 'maxmustermann@gmail.com'};
  isMenuVisible: boolean = false;

  constructor(private authService: AuthService) {}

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
    this.authService.logout();
  }
}
