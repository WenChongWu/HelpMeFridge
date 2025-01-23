import { Component, HostListener, OnInit } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { NgIf } from '@angular/common';
import {deleteAuthData, getEmail, getUsername} from '../../api/user_api';

@Component({
  selector: 'app-profile-menu',
  templateUrl: './profile-menu.component.html',
  styleUrls: ['./profile-menu.component.css'],
  imports: [MatIcon, NgIf],
})
export class ProfileMenuComponent implements OnInit {
  user: { username: string; email: string } = { username: '', email: '' };
  isMenuVisible: boolean = false;

  ngOnInit(): void {
    this.user = {
      username: getUsername() || 'No username available',
      email: getEmail() || 'No email available'
    };
  }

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
    deleteAuthData();
    window.location.reload();
  }
}
