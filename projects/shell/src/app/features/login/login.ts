import { HttpClient } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from 'shared-state';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
import {
  Router,
  ActivatedRoute
} from '@angular/router';


@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  http = inject(HttpClient);
  router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  authService = inject(AuthService);
  destroyref = inject(DestroyRef);
  fb = inject(FormBuilder);

  readonly loading = signal(false);
  readonly errorMessage = signal('');

  readonly sessionMessage = signal(

    this.route.snapshot.queryParamMap.get('reason')
      === 'session-expired'

      ? 'Your session has expired. Please sign in again.'

      : ''

  );

  loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  })

  onSubmit(): void {
    if (this.loading()) {
      return;
    }
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    this.loading.set(true);
    this.errorMessage.set('');

    const credentials = this.loginForm.getRawValue()
    this.sessionMessage.set('');
    this.authService.login(credentials).pipe(
      takeUntilDestroyed(this.destroyref),
      finalize(() => {
        this.loading.set(false)
      })
    ).subscribe({
      next: () => {

        const returnUrl =
          this.route.snapshot.queryParamMap.get('returnUrl');

        const landingPage =
          this.authService.hasPermission('dashboard:view')
            ? '/dashboard'
            : '/tracking';

        const allowedReturnUrls = [
          '/',
          '/dashboard',
          '/tracking'
        ];

        const target =
          returnUrl && allowedReturnUrls.includes(returnUrl)
            ? returnUrl
            : landingPage;

        void this.router.navigateByUrl(target, {
          replaceUrl: true
        });

      },
      error: error => {
        if (error.status === 401) {
          this.errorMessage.set(
            'Invalid email or password.'
          );
        } else {

          this.errorMessage.set(
            'Unable to sign in. Please try again.'
          );

        }
      }
    })
  }
}
