import { Component, signal, inject } from '@angular/core';
import { RouterOutlet, RouterLink} from '@angular/router';
import { Auth } from './services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private auth = inject(Auth);
  private router = inject(Router);

  isLoggedIn = this.auth.isLoggedIn();
  currentUser = this.auth.getCurrentUser();

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  protected readonly title = signal('angular-task-manager');
}
