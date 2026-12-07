
import { inject } from '@angular/core';

import {
  HttpInterceptorFn
} from '@angular/common/http';

import { AuthService } from '../services/auth.service';

import { API_BASE_URL } from '../config/api.config';

export const authInterceptor: HttpInterceptorFn = (
  req,
  next
) => {
  debugger; 

  // Only intercept our backend API requests
  const isLogiFlowApi =
    req.url === API_BASE_URL ||
    req.url.startsWith(`${API_BASE_URL}/`);

  if (!isLogiFlowApi) {
    return next(req);
  }

  // Do not attach JWT to login requests
  if (req.url === `${API_BASE_URL}/auth/login`) {
    return next(req);
  }

  const authService = inject(AuthService);

  const token = authService.token();

  // If no token is available, continue normally
  if (!token) {
    return next(req);
  }

  // Clone request and attach Authorization header
  const authRequest = req.clone({

    setHeaders: {
      Authorization: `Bearer ${token}`
    }

  });

  // Forward modified request
  return next(authRequest);

};
