import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from 'shared-state';

export const authGuard: CanActivateFn = (route, state) => {

  const authService = inject(AuthService);
  const router  = inject(Router);

  if(authService.hasValidSession()){
    return true;
  }

  const hadsession = authService.isLoggedIn();
  authService.logout();
  return router.createUrlTree(['/login'], {
    queryParams:{
      returnUrl: state.url, 
      ...(hadsession 
        ? { reason: 'session-expired' }
        : {})
    }
  });
};
