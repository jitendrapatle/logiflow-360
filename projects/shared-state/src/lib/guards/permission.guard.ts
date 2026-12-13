
import { inject } from '@angular/core';

import {
  CanMatchFn,
  Router
} from '@angular/router';

import type { Permission } from 'shared-models';

import { AuthService } from '../services/auth.service';

export const permissionGuard = (
  requiredPermission: Permission
): CanMatchFn => {

  return (route, segments) => {

    const authService = inject(AuthService);

    const router = inject(Router);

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

    if (
      authService.hasPermission(requiredPermission)
    ) {

      return true;

    }

    return router.createUrlTree(['/unauthorized']);

  };

};
