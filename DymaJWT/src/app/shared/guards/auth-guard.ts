import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Authservice } from '../services/authservice';

export const authGuard: CanActivateFn = async (route, state) => {
  const authService = inject(Authservice);
  const router = inject(Router);
  const isLoggedin = !!await authService.fetchCurrentUser();
  if (!isLoggedin) {
    router.navigate(['/signin']);
  }
  return isLoggedin;
};
