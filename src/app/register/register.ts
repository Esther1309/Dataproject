import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink, CommonModule], // Added FormsModule
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register { // (Or RegisterComponent depending on your setup)
  
  // Variables to hold the form data
  fullName = '';
  email = '';
  password = '';
  confirmPassword = '';

  // Inject Router (to navigate) and HttpClient (to talk to Django)
  constructor(private router: Router, private http: HttpClient) {}

  onRegister() {
    // 1. Basic validation: Do passwords match?
    if (this.password !== this.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // 2. Prepare the data
    const userData = {
      name: this.fullName,
      email: this.email,
      password: this.password
    };

    // 3. Send to Django
    this.http.post('http://127.0.0.1:8001/api/register/', userData).subscribe({
      next: (response: any) => {
        alert("Account created successfully! Redirecting to login...");
        this.router.navigate(['/login']); // Go to login page after success
      },
      error: (error) => {
        console.error("Registration error:", error);
        alert(error.error.error || "Something went wrong. Try again.");
      }
    });
  }
}
