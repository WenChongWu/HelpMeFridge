// profile-dialog.component.ts
import { Component, Input, Output, EventEmitter, AfterViewInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { loginUser, registerUser, setAuthData } from '../../api/user_api';

@Component({
  selector: 'app-profile-dialog',
  imports: [FormsModule, MatIcon, MatButtonModule],
  templateUrl: './profile-dialog.component.html',
  styleUrls: ['./profile-dialog.component.css']
})
export class ProfileDialogComponent implements AfterViewInit {
  user: { username: string, email: string, password: string } = { username: '', email: '', password: '' };

  logindialog: HTMLDialogElement | null = null;
  registerdialog: HTMLDialogElement | null = null;
  openDialog: HTMLElement | null = null;
  openregisterDialog: HTMLElement | null = null;
  closeLoginDialog: HTMLElement | null = null;
  closeRegisterDialog: HTMLElement | null = null;

  @Input() label: string = 'Login';
  @Output() buttonClick = new EventEmitter<void>();

  handleClick() {
    this.buttonClick.emit();
  }

  ngAfterViewInit() {
    this.logindialog = document.getElementById('login-dialog') as HTMLDialogElement;
    this.registerdialog = document.getElementById('register-dialog') as HTMLDialogElement;
    this.openDialog = document.getElementById('openDialog');
    this.openregisterDialog = document.getElementById('open-register-dialog');
    this.closeLoginDialog = document.getElementById('closeLoginDialog');
    this.closeRegisterDialog = document.getElementById('closeRegisterDialog');

    if (this.openDialog && this.logindialog) {
      this.openDialog.addEventListener('click', () => {
        this.logindialog?.showModal();
      });
    }
    if (this.openregisterDialog && this.registerdialog) {
      this.openregisterDialog.addEventListener('click', () => {
        this.registerdialog?.showModal();
      });
    }
    if (this.closeLoginDialog && this.logindialog) {
      this.closeLoginDialog.addEventListener('click', () => {
        this.logindialog?.close();
      });
    }
    if (this.closeRegisterDialog && this.registerdialog) {
      this.closeRegisterDialog.addEventListener('click', () => {
        this.registerdialog?.close();
      });
    }
  }

  async login() {
    console.log(this.user.email, this.user.password);
    let response = await loginUser(this.user.email, this.user.password);
    console.log(response);
    if (response.message === "Login successful") {
      console.log("Login successful");
      if(response.token) {
        setAuthData(response.token, response.user.username, response.user.email);
      }
      this.logindialog?.close();
      window.location.reload();
    } else {
      alert("Login failed. Please check your credentials.");
    }
  }

  async register() {
    let response = await registerUser(this.user.username, this.user.email, this.user.password);
    console.log(response);
    if(response && response.token) {
      setAuthData(response.token, response.user.username, response.user.email);
      this.registerdialog?.close();
      window.location.reload();
    } else {
      alert("Registration failed or token missing.");
    }
  }
}
