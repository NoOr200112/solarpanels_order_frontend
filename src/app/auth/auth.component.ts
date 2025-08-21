import { Component } from '@angular/core';
import { AuthService } from '../auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.css']
})
export class AuthComponent {
  isLogin = true;
  user = { name: '', email: '', password: '' };
  loading = false;

  constructor(private authService: AuthService, private router: Router) {}

  toggleMode() {
    this.isLogin = !this.isLogin;
    this.user = { name: '', email: '', password: '' };
  }

  onSubmit() {
    if (!this.user.email || !this.user.password) {
      alert("Please enter both email and password.");
      return;
    }

    this.loading = true;

    if (this.isLogin) {
      this.authService.login(this.user.email, this.user.password).subscribe({
        next: (response: any) => {
          console.log('✅ Login success:', response);

          // Save user in localStorage
          localStorage.setItem('customer', JSON.stringify(response));

          // Redirect to dashboard
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          console.error('❌ Login error:', err);

          if (err.status === 401) {
            alert("You have to sign up before logging in.");
          } else if (err.status === 0) {
            alert("Cannot connect to the server. Check backend is running.");
          } else {
            alert(err.error?.error || 'Login failed. Check your credentials.');
          }
        },
        complete: () => {
          this.loading = false;
        }
      });
    } else {
      this.authService.signup(this.user).subscribe({
        next: (response: any) => {
          console.log('✅ Signup success:', response);
          alert('Signup successful! You can now log in.');
          this.toggleMode(); // Switch back to login form
        },
        error: (err) => {
          console.error('❌ Signup error:', err);
          if (err.status === 409) {
            alert("Email already exists. Try logging in.");
          } else {
            alert(err.error?.error || 'Signup failed. Try again.');
          }
        },
        complete: () => {
          this.loading = false;
        }
      });
    }
  }
}
