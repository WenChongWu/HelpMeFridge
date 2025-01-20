import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-registration-dialog',
  imports: [FormsModule, MatIcon, MatButtonModule],
  templateUrl: './registration-dialog.component.html',
  styleUrl: './registration-dialog.component.css'
})
export class RegistrationDialogComponent {

    user: {username: string, email: string, password: string} = {username: '', email: '', password: ''};

    dialog: HTMLDialogElement | null = null;
    openDialog: HTMLElement | null = null;
    closeDialog: HTMLElement | null = null;
    @Input() label: string = 'Register';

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
    register(){
      // TODO: register logic
    }
}
