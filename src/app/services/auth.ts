import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private mockUsers = [
    { email: 'test@test.com', password: '123456' },
    { email: 'admin@admin.com', password: 'admin123' }
  ];

  private loggedIn = signal(false);
  private currentUser = signal<string | null>(null);

  login(email: string, password: string): boolean {
    const user = this.mockUsers.find(
      u => u.email === email && u.password === password
    );

    if (user) {
      this.loggedIn.set(true);
      this.currentUser.set(email);
      return true;   // ← login reușit
    }

    return false;    // ← credențiale greșite
  }

  logout() {
    this.loggedIn.set(false);
    this.currentUser.set(null);
  }

  isLoggedIn() {
    return this.loggedIn;       // ← returnează signal-ul
  }

  getCurrentUser() {
    return this.currentUser;    // ← returnează signal-ul
  }

  register(email: string, password: string): boolean {
    if (this.mockUsers.some(u => u.email === email)) {
      return false; // ← email deja înregistrat
    }

    this.mockUsers.push({ email, password });
    return true; // ← înregistrare reușită
  }
}