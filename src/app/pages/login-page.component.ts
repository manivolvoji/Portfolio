import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslatePipe],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css'
})
export class LoginPageComponent {
  private readonly translate = inject(TranslateService);
  protected readonly demoEmail = 'demo@manikanta.dev';
  protected readonly demoPassword = 'Password@123';

  protected email = localStorage.getItem('savedLoginEmail') ?? '';
  protected password = '';
  protected rememberMe = !!this.email;
  protected message = '';
  protected messageType: 'info' | 'success' | 'error' = 'info';
  protected isSubmitting = false;

  constructor(private readonly router: Router) {}

  protected showInfo(messageKey: string): void {
    this.message = this.translate.instant(messageKey);
    this.messageType = 'info';
  }

  protected submit(): void {
    const email = this.email.trim();
    const password = this.password.trim();

    if (!email || !password) {
      this.message = this.translate.instant('login.missingCredentials');
      this.messageType = 'error';
      return;
    }

    if (email !== this.demoEmail || password !== this.demoPassword) {
      this.message = this.translate.instant('login.invalidLogin');
      this.messageType = 'error';
      return;
    }

    this.isSubmitting = true;
    this.message = this.translate.instant('login.success');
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
