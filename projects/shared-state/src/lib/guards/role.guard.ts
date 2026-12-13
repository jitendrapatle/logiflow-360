
import { inject } from '@angular/core';

import {
  CanMatchFn,
  Router
} from '@angular/router';

import type { UserRole } from 'shared-models';

import { AuthService } from '../services/auth.service';

export const roleGuard = (
  allowedRoles: UserRole[]
): CanMatchFn => {

  return (route, segments) => {

    const authService = inject(AuthService);

    const router = inject(Router);

    // Authentication check
    if (!authService.hasValidSession()) {

      const hadSession = authService.isLoggedIn();

      authService.logout();

      const returnUrl =
        '/' + segments.map(s => s.toString()).join('/');

      return router.createUrlTree(['/login'], {

        queryParams: {
          returnUrl,
          ...(hadSession
            ? { reason: 'session-expired' }
            : {})
        }

      });

    }

    // Authorization check
    const role = authService.userRole();

    if (role && allowedRoles.includes(role)) {

      return true;

    }

    return router.createUrlTree(['/unauthorized']);

  };

};
