import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-student-dashboard',
  standalone:true,
  imports: [FormsModule,CommonModule],
  templateUrl: './student-dashboard.html',
  styleUrl: './student-dashboard.css'
})
export class StudentDashboard implements OnInit{

  dashboard = { course: '', tutorName: '' };

  constructor(private router:Router) {}

  ngOnInit() {
    const data = localStorage.getItem('studentDashboard');
    if (data) {
      this.dashboard = JSON.parse(data);
    } else {
      this.router.navigate(['/student-login']);
    }
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/student-login']);
  }
}
