import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, TranslateModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  email: string = '';
  password: string = '';
  isLoading: boolean = false;
  error: string | null = null;
  returnUrl: string = '/dashboard';

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Get return URL from route parameters or default to '/dashboard'
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/dashboard';
    
    // If already authenticated, redirect to dashboard
    if (this.authService.isAuthenticated()) {
      this.router.navigate([this.returnUrl]);
    }
  }

  /**
   * Handle login form submission
   */
  onSubmit(): void {
    if (!this.email.trim() || !this.password.trim()) {
      this.error = 'Please enter both email and password';
      return;
    }

    this.isLoading = true;
    this.error = null;

    this.authService.login({
      email: this.email.trim(),
      password: this.password
    }).subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response.success && response.user) {
          // Login successful, redirect to dashboard
          this.router.navigate([this.returnUrl]);
        } else {
          // Login failed
          this.error = response.message || 'Login failed. Please try again.';
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.error = 'An error occurred during login. Please try again.';
        console.error('Login error:', err);
      }
    });
  }
}
