import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login-register',
  templateUrl: './login-register.component.html',
  styleUrls: ['./login-register.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class LoginRegisterComponent {
  mode: 'login' | 'register' | 'forgot' = 'login';

  // مقادیر فرم‌ها (دستی نگهداری می‌کنیم)
  loginData = { email: '', password: '', remember: false };
  registerData = { name: '', email: '', referral: '', password: '', confirm: '', agree: false };
  forgotData = { email: '' };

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
