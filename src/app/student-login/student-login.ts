import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-student-login',
  standalone : true,
  imports: [FormsModule,CommonModule],
  templateUrl: './student-login.html',
  styleUrl: './student-login.css'
})
export class StudentLogin {
loginData = {
    email: '',
    password: ''
  };

  errorMessage: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  onLogin() {
    this.http.post<any>('http://localhost:8080/slogin', this.loginData)
      .subscribe({
        next: (res) => {
          // Save JWT in localStorage
          localStorage.setItem('token', res.token);
          localStorage.setItem('studentEmail', res.email);
          localStorage.setItem('studentDashboard', JSON.stringify(res.studentDashboard));

          // Redirect to dashboard
          this.router.navigate(['/student-dashboard']);
        },
        error: (err) => {
          this.errorMessage = err.error || 'Invalid email or password';
        }
      });
  }
}
