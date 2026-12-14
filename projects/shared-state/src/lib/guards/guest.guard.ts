import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from 'shared-state';

export const guestGuard: CanActivateFn = (route, state) => {

  const authService = inject(AuthService);
  const router = inject(Router)

  if (!authService.hasValidSession()) {
    authService.logout();
    return true;
  }
  return router.createUrlTree([
    authService.hasPermission('dashboard:view')
      ? '/dashboard'
      : '/tracking'
  ]);
};
