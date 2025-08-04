import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tutor-signup',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './tutor-signup.html',
  styleUrl: './tutor-signup.css'
})
export class TutorSignup {

  constructor(private http: HttpClient){}

  tutor = {
    tName: '',
    tEmail: '',
    tPassword: '',
    tCourse: '',
    tPhoneNumber: ''
  };

  onSubmit() {
  const url = 'http://localhost:8080/tsignup';

  this.http.post(url, this.tutor, { responseType: 'text' }).subscribe({
    next: response => {
      alert(`✅ ${response}`);  // Shows "Tutor registered successfully" or similar
      console.log('Server response:', response);
    },
    error: err => {
      alert('❌ Signup failed. Please try again.');
      console.error(err);
    }
  });
}


}
