
import { inject } from '@angular/core';

import {
  HttpErrorResponse,
  HttpInterceptorFn
} from '@angular/common/http';

import { Router } from '@angular/router';

import {
  catchError,
  throwError
} from 'rxjs';

import { AuthService } from '../services/auth.service';

import {
  ParcelSelectionService
} from '../services/parcel-selection.service';

import {
  FacilityContextService
} from '../services/facility-context.service';

import { API_BASE_URL } from '../config/api.config';

export const errorInterceptor: HttpInterceptorFn = (
  req,
  next
) => {

  const isLogiFlowApi =
    req.url === API_BASE_URL ||
    req.url.startsWith(`${API_BASE_URL}/`);

  // Ignore external API requests
  if (!isLogiFlowApi) {
    return next(req);
  }

  const authService = inject(AuthService);

  const router = inject(Router);

  const parcelSelection = inject(
    ParcelSelectionService
  );

  const facilityContext = inject(
    FacilityContextService
  );

  const isLoginRequest =
    req.url === `${API_BASE_URL}/auth/login`;

  return next(req).pipe(

    catchError((error: HttpErrorResponse) => {

      // 401 - Missing, invalid or expired token
      if (error.status === 401 && !isLoginRequest) {

        const requestToken =
          req.headers.get('Authorization');

        const currentToken = authService.token();

        // Ignore outdated authentication failures
        const isCurrentSession =
          requestToken === `Bearer ${currentToken}`;

        if (
          authService.isLoggedIn() &&
          isCurrentSession
        ) {

          authService.logout();

          parcelSelection.clearSelection();

          facilityContext.setFacility('FAC-001');

          void router.navigate(['/login'], {
            queryParams: {
              reason: 'session-expired'
            },
            replaceUrl: true
          });

        } else if (
          !authService.isLoggedIn() &&
          !router.url.startsWith('/login')
        ) {

          void router.navigate(['/login'], {
            replaceUrl: true
          });

        }

      }

      // 403 - Authenticated but not authorized
      if (error.status === 403) {

        console.warn(
          'Access denied:',
          req.url
        );

      }

      // Network failure
      if (error.status === 0) {

        console.warn(
          'Unable to connect to the API'
        );

      }

      // Server error
      if (error.status >= 500) {

        console.error(
          'Backend server error:',
          error.status
        );

      }

      // Forward error to the calling component
      return throwError(() => error);

    })

  );

};
