import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { Auth } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(Auth);
  const router = inject(Router);

  if (auth.isLoggedIn()()) {  // ← dublu () — isLoggedIn() returnează signal, al doilea () citește valoarea
    return true;   // ← ești logat, poți accesa ruta
  }

  router.navigate(['/login']);  // ← nu ești logat, te trimite la login
  return false;                 // ← blochează accesul la rută
};