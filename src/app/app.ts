import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TutorSignup } from './tutor-signup/tutor-signup';
import { TutorLogin } from './tutor-login/tutor-login';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,TutorSignup,TutorLogin],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('itservices');
}
