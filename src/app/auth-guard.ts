import { Injectable } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

Injectable({
  providedIn: 'root'
})
export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const token = localStorage.getItem('jwtToken');

  if (token) {
    return true; // ✅ Allow access
  } else {
    router.navigate(['/tutor-login']); // ❌ Redirect to login
    return false;
  }
};

