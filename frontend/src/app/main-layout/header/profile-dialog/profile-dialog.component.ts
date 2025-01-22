import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import {Router} from '@angular/router';
import {AuthService} from '../../../../api/auth.service';
import {loginUserResp, registerUserResp} from '../../../../api/models/User';
import {loginUser, registerUser} from '../../../../api/user_api';

@Component({
  selector: 'app-profile-dialog',
  imports: [FormsModule,
            MatIcon,
            MatButtonModule],
  templateUrl: './profile-dialog.component.html',
  styleUrl: './profile-dialog.component.css'
})
export class ProfileDialogComponent {

  constructor(private authService: AuthService, private router: Router) {}

  user: {username: string, email: string, password: string} = {username: '', email: '', password: ''};



  logindialog: HTMLDialogElement | null = null;
  registerdialog: HTMLDialogElement | null = null;
  openDialog: HTMLElement | null = null;
  openregisterDialog: HTMLElement | null = null;
  closeDialog: HTMLElement | null = null;
  @Input() label: string = 'Login';

  // listening to the button for actions
  @Output() buttonClick = new EventEmitter<void>();

  // emits any actions on the button
  handleClick() {
    this.buttonClick.emit();
  };
  ngAfterViewInit() {
    this.logindialog = document.getElementById('login-dialog') as HTMLDialogElement;
    this.registerdialog = document.getElementById('register-dialog') as HTMLDialogElement;
    this.openDialog = document.getElementById('openDialog');
    this.openregisterDialog = document.getElementById('open-register-dialog');
    this.closeDialog = document.getElementById('closeDialog');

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
    if (this.closeDialog && this.logindialog){
      this.closeDialog.addEventListener('click', () => {
        this.logindialog?.close();
      })
    }
  }


  async login() {
    let response: loginUserResp;
    try {
      response = await loginUser(this.user.email, this.user.password);
      if (response.message === 'Login successful') {
        this.authService.login(this.user.email, this.user.password);
        alert('Login successful');
        this.router.navigate(['/']); // Redirect to home
      }
    } catch (error) {
      console.error(`Error on loginUser: ${error}`);
      alert('Login failed. Please try again.');
    }
  }
  async register(){
    console.log(this.user);
    let response: registerUserResp;
    try {
      response = await registerUser(this.user.username, this.user.email, this.user.password);
      console.log(response);
    } catch (error) {
      console.error(`Error on registerUser: ${error}`);
      throw error;
    }
    if (response.message == "User created successfully") {
      console.log("User created successfully");
      alert("User created successfully");
    }
  }
}
