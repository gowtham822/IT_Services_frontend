import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tutor-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tutor-dashboard.html',
  styleUrl: './tutor-dashboard.css'
})
export class TutorDashboard implements OnInit {

  students: any[] = [];

  constructor(private router: Router) {}

  ngOnInit() {
    const data = localStorage.getItem('students');

    if (data) {
      try {
        this.students = JSON.parse(data);
        console.log("✅ Loaded students:", this.students);
      } catch (err) {
        console.error("❌ Failed to parse students from localStorage", err);
      }
    } else {
      console.log("⚠️ No student data found in localStorage.");
    }
  }

  logout() {
    localStorage.removeItem('jwtToken');
    this.router.navigate(['/tutor-login']);
  }
}
