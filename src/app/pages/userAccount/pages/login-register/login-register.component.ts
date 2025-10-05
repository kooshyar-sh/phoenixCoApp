import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CustomCheckboxComponent } from '../../../../modules/shared/components/custom-checkbox/custom-checkbox.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-register',
  standalone: true,
  imports: [CommonModule, FormsModule, CustomCheckboxComponent],
  templateUrl: './login-register.component.html',
  styleUrls: ['./login-register.component.scss'],
})
export class LoginRegisterComponent {
  mode: 'login' | 'register' | 'forgot' = 'login';

  constructor(private router: Router) {}

  // 🔥 کنترل نمایش پسوردها
  showLoginPassword = false;
  showRegisterPassword = false;
  showConfirmPassword = false;

  togglePassword(type: 'login' | 'register' | 'confirm') {
    if (type === 'login') this.showLoginPassword = !this.showLoginPassword;
    if (type === 'register')
      this.showRegisterPassword = !this.showRegisterPassword;
    if (type === 'confirm') this.showConfirmPassword = !this.showConfirmPassword;
  }

  goHome() {
    this.router.navigate(['/']);
  }

  loginData = {
    email: '',
    password: '',
    remember: false,
  };

  registerData = {
    name: '',
    email: '',
    referral: '',
    password: '',
    confirm: '',
    agree: false,
  };

  forgotData = {
    email: '',
  };

  showLogin() {
    this.mode = 'login';
  }

  showRegister() {
    this.mode = 'register';
  }

  showForgot() {
    this.mode = 'forgot';
  }

  submitLogin() {
    console.log('Login Data:', this.loginData);
  }

  submitRegister() {
    console.log('Register Data:', this.registerData);
  }

  submitForgot() {
    console.log('Forgot Data:', this.forgotData);
  }
}
