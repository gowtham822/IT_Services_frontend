import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-signup',
  standalone : true,
  imports: [FormsModule,CommonModule],
  templateUrl: './student-signup.html',
  styleUrl: './student-signup.css'
})
export class StudentSignup {

  student = {
    sName: '',
    sEmail: '',
    sPassword: '',
    sPhoneNumber: null,
    sCourse: ''
  };

  message = '';

  constructor(private http:HttpClient) {}

  onSubmit() {
    this.http.post('http://localhost:8080/ssignup', this.student, { responseType: 'text' })
      .subscribe({
        next: (response) => {
         alert(`✅ ${response}`);  // Shows "Tutor registered successfully" or similar
      console.log('Server response:', response);
        },
        error: (err) => {
          console.error('Error:', err);
          this.message = 'Something went wrong!';
        }
      });
  }
}
