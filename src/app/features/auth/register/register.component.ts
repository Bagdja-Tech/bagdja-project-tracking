import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslateModule],
  template: `
    <div class="auth-page">
      <div class="auth-container">
        <h1>{{ 'AUTH.REGISTER_TITLE' | translate }}</h1>
        <p class="auth-subtitle">{{ 'AUTH.REGISTER_SUBTITLE' | translate }}</p>
        <div class="auth-placeholder">
          <p>{{ 'AUTH.COMING_SOON' | translate }}</p>
          <a routerLink="/" class="back-link">{{ 'AUTH.BACK_HOME' | translate }}</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-page {
      min-height: calc(100vh - 200px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2rem;
    }
    .auth-container {
      max-width: 500px;
      width: 100%;
      text-align: center;
    }
    h1 {
      font-size: 2rem;
      margin-bottom: 1rem;
      color: #2c3e50;
    }
    .auth-subtitle {
      color: #6c757d;
      margin-bottom: 2rem;
    }
    .auth-placeholder {
      background: #f8f9fa;
      padding: 3rem;
      border-radius: 8px;
      border: 1px solid #dee2e6;
    }
    .back-link {
      display: inline-block;
      margin-top: 1rem;
      color: #3498db;
      text-decoration: none;
      &:hover {
        text-decoration: underline;
      }
    }
  `]
})
export class RegisterComponent {}
