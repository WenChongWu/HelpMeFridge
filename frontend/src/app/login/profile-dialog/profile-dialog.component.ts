import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { HttpClient } from '@angular/common/http';
import { WebrequestService } from '../../service/webrequest.service';
import {} from '../../service/auth.service';

@Component({
  selector: 'app-profile-dialog',
  imports: [FormsModule, MatIcon, MatButtonModule],
  templateUrl: './profile-dialog.component.html',
  styleUrl: './profile-dialog.component.css'
})
export class ProfileDialogComponent {

  user: {username: string, password: string} = {username: '', password: ''};



  dialog: HTMLDialogElement | null = null;
  openDialog: HTMLElement | null = null;
  closeDialog: HTMLElement | null = null;
  @Input() label: string = 'Login';

  // listening to the button for actions
  @Output() buttonClick = new EventEmitter<void>();

  // emits any actions on the button
  handleClick() {
    this.buttonClick.emit();
  };
  ngAfterViewInit() {
    this.dialog = document.getElementById('my-dialog') as HTMLDialogElement;
    this.openDialog = document.getElementById('openDialog');
    this.closeDialog = document.getElementById('closeDialog');

    if (this.openDialog && this.dialog) {
      this.openDialog.addEventListener('click', () => {
        this.dialog?.showModal();
      });
    }
    if (this.closeDialog && this.dialog){
      this.closeDialog.addEventListener('click', () => {
        this.dialog?.close();
      })
    }
  }
  login() {
    // TODO: login logic
  }
  register(){
    // TODO: register logic
  }
}
