
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../../services/auth';

@Component({
  selector: 'app-register',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  email = '';
  username = '';
  password = '';
  confirmPassword = '';
  errorMessage = '';
  successMessage = '';
  isLoading = false;

  constructor(
    private http: HttpClient,
    private auth: Auth,
    private router: Router
  ) {}

  onRegister(): void {
    this.errorMessage = '';
    this.successMessage = '';

    const email = this.email.trim().toLowerCase();
    const username = this.username.trim();

    if (!email || !username || !this.password || !this.confirmPassword) {
      this.errorMessage = 'Please complete all fields.';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match.';
      return;
    }

    if (this.password.length < 8) {
      this.errorMessage = 'Password must be at least 8 characters long.';
      return;
    }

    const formData = new FormData();
    formData.append('email', email);
    formData.append('username', username);
    formData.append('password', this.password);

    this.isLoading = true;

    this.http.post('/api/v1/auth/register', formData).subscribe({
      next: () => {
        this.successMessage = 'Account created successfully! Signing you in...';

        this.auth.login(username, this.password).subscribe({
          next: () => {
            this.isLoading = false;
            this.email = '';
            this.username = '';
            this.password = '';
            this.confirmPassword = '';

            this.router.navigate(['/dashboard']);
          },
          error: () => {
            this.isLoading = false;
            this.errorMessage =
              'Account created, but automatic sign-in failed. Please sign in manually.';
          }
        });
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage =
          error.error?.error || 'Registration failed. Please try again.';
      }
    });
  }
}
