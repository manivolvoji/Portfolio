import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css'
})
export class LoginPageComponent {
  protected readonly demoEmail = 'demo@manikanta.dev';
  protected readonly demoPassword = 'Password@123';

  protected email = localStorage.getItem('savedLoginEmail') ?? '';
  protected password = '';
  protected rememberMe = !!this.email;
  protected message = '';
  protected messageType: 'info' | 'success' | 'error' = 'info';
  protected isSubmitting = false;

  constructor(private readonly router: Router) {}

  protected showInfo(message: string): void {
    this.message = message;
    this.messageType = 'info';
  }

  protected submit(): void {
    const email = this.email.trim();
    const password = this.password.trim();

    if (!email || !password) {
      this.message = 'Enter both email and password.';
      this.messageType = 'error';
      return;
    }

    if (email !== this.demoEmail || password !== this.demoPassword) {
      this.message = 'Invalid login. Please use the demo credentials shown above.';
      this.messageType = 'error';
      return;
    }

    this.isSubmitting = true;
    this.message = 'Login successful. Redirecting to the portfolio...';
    this.messageType = 'success';

    if (this.rememberMe) {
      localStorage.setItem('savedLoginEmail', email);
    } else {
      localStorage.removeItem('savedLoginEmail');
    }

    localStorage.setItem('isStaticLoggedIn', 'true');

    window.setTimeout(() => {
      void this.router.navigate(['/home']);
    }, 1200);
  }
}
