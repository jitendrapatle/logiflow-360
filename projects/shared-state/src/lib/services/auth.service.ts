
import {
  Injectable,
  inject,
  signal,
  computed
} from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable, tap } from 'rxjs';

import type {
  User,
  LoginRequest,
  LoginResponse,
  AuthSession,
  Permission
} from 'shared-models';
import { API_BASE_URL } from '../config/api.config';
import { ROLE_PERMISSIONS } from '../config/role-permissions.config';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl =
    `${API_BASE_URL}/auth`;

  private readonly storageKey =
    'logiflow_auth_session';

  // Private authentication state
  private readonly session = signal<AuthSession | null>(
    this.restoreSession()
  );

  // Public read-only derived state
  readonly currentUser = computed<User | null>(() =>
    this.session()?.user ?? null
  );

  readonly token = computed(() =>
    this.session()?.token ?? null
  );

  readonly isLoggedIn = computed(() =>
    this.session() !== null
  );

  readonly userRole = computed(() =>
    this.currentUser()?.role ?? null
  );

  readonly permissions = computed<
    readonly Permission[]
  >(() => {

    const role = this.userRole();

    return role
      ? ROLE_PERMISSIONS[role] ?? []
      : [];

  });

  hasPermission(permission: Permission): boolean {

    return this.permissions().includes(permission);

  }

  // Login
  login(
    credentials: LoginRequest
  ): Observable<LoginResponse> {

    return this.http.post<LoginResponse>(
      `${this.apiUrl}/login`,
      credentials
    ).pipe(

      tap(response => {

        const session: AuthSession = {
          token: response.token,
          user: response.user
        };

        this.saveSession(session);

      })

    );

  }

  // Logout
  logout(): void {

    sessionStorage.removeItem(this.storageKey);

    this.session.set(null);

  }

  // Save authentication details
  private saveSession(session: AuthSession): void {

    sessionStorage.setItem(
      this.storageKey,
      JSON.stringify(session)
    );

    this.session.set(session);

  }

  // Restore authentication after refresh

  private restoreSession(): AuthSession | null {

    try {

      const storedSession = sessionStorage.getItem(
        this.storageKey
      );

      if (!storedSession) {
        return null;
      }

      const session = JSON.parse(storedSession) as AuthSession;

      if (
        !session?.token ||
        !session?.user?.id ||
        this.isTokenExpired(session.token)
      ) {

        sessionStorage.removeItem(this.storageKey);

        return null;

      }

      return session;

    } catch {

      sessionStorage.removeItem(this.storageKey);

      return null;

    }

  }


  private isTokenExpired(token: string): boolean {

    try {

      const payload = token.split('.')[1];

      if (!payload) {
        return true;
      }

      const base64 = payload
        .replace(/-/g, '+')
        .replace(/_/g, '/');

      const decoded = JSON.parse(atob(base64));

      if (typeof decoded.exp !== 'number') {
        return true;
      }

      return decoded.exp * 1000 <= Date.now();

    } catch {

      return true;

    }

  }

  hasValidSession(): boolean {

    const token = this.token();

    return !!token && !this.isTokenExpired(token);

  }

}
