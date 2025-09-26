import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { CustomRadioComponent } from '../../../../modules/shared/components/custom-radio/custom-radio.component';

@Component({
  selector: 'app-security',
  templateUrl: './security.component.html',
  styleUrls: ['./security.component.scss'],
  standalone: true,
  imports: [FormsModule, CustomRadioComponent, NgIf],
})
export class SecurityComponent {
  // selected login method: 'email' | 'app'
  loginMethod: 'email' | 'app' = 'email';

  // password fields
  currentPassword = '';
  newPassword = '';
  repeatPassword = '';

  changesMade = false;

  selectMethod(method: 'email' | 'app') {
    this.loginMethod = method;
  }

  onChange() {
    this.changesMade = true;
  }

  saveChanges() {
    console.log('Saving changes...');
    console.log('Login Method:', this.loginMethod);
    console.log('Current Password:', this.currentPassword);
    console.log('New Password:', this.newPassword);
    console.log('Repeat Password:', this.repeatPassword);

    this.changesMade = false;
  }
}
