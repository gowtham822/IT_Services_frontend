import { Routes } from '@angular/router';
import { TutorLogin } from './tutor-login/tutor-login';
import { TutorSignup } from './tutor-signup/tutor-signup';
import { TutorDashboard } from './tutor-dashboard/tutor-dashboard';
import { authGuard } from './auth-guard';

export const routes: Routes = [
{ path: 'tutor-login', loadComponent: () => import('./tutor-login/tutor-login').then(m => m.TutorLogin) },

{path: 'tutor-signup',loadComponent: () => import('./tutor-signup/tutor-signup').then(m => m.TutorSignup)},

{path: 'tutor-dashboard',loadComponent: () => import('./tutor-dashboard/tutor-dashboard').then(m => m.TutorDashboard),
    canActivate: [authGuard]},
{path: 'homepage',loadComponent: () => import('./homepage/homepage').then(m => m.Homegape)},

{path: 'student-signup',loadComponent: () => import('./student-signup/student-signup').then(m => m.StudentSignup)} ,

{path: 'student-login',loadComponent: () => import('./student-login/student-login').then(m => m.StudentLogin)},

{path: 'student-dashboard',loadComponent: () => import('./student-dashboard/student-dashboard').then(m => m.StudentDashboard)},

];
