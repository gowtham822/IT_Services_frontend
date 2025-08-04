import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tutor-login',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './tutor-login.html',
  styleUrl: './tutor-login.css'
})
export class TutorLogin {

  loginData = { email: '', password: '' };

  constructor(private http: HttpClient, private router: Router) {}

  onLogin() {
  this.http.post<any>('http://localhost:8080/tlogin', this.loginData).subscribe({
    next: res => {

      console.log("✅ FULL login response:", res); // Add this line

      localStorage.setItem('jwtToken', res.token);
      localStorage.setItem('email', res.email);
      
      if (res.student && Array.isArray(res.student)) {
    localStorage.setItem('students', JSON.stringify(res.student));
  } else {
    console.warn("❗️Student data missing or invalid");
    localStorage.removeItem('students'); // Clean old data if any
  }
  
      //alert('✅ Login successful');
      this.router.navigate(['/tutor-dashboard']);
    },
    error: err => {
      alert('❌ Invalid credentials');
      console.error(err);
    }
  });
}

}
