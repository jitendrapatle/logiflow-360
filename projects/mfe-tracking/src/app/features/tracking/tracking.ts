import {
  Component,
  OnInit,
  DestroyRef,
  Injector,
  inject,
  signal,
  computed
} from '@angular/core';

import {
  toObservable,
  takeUntilDestroyed
} from '@angular/core/rxjs-interop';

import {
  combineLatest,
  switchMap,
  catchError,
  finalize,
  of
} from 'rxjs';

import { Parcel } from 'shared-models';
import { AuthService, FacilityContextService } from 'shared-state';

import { ParcelService } from '../../services/parcel';

@Component({
  selector: 'app-tracking',
  imports: [],
  templateUrl: './tracking.html',
  styleUrl: './tracking.scss'
})
export class Tracking implements OnInit {
  readonly authService = inject(AuthService)
  private parcelService = inject(ParcelService);
  private facilityContext = inject(FacilityContextService);
  private destroyRef = inject(DestroyRef);

  // UI state
  parcels = signal<Parcel[]>([]);
  loading = signal(false);
  errorMessage = signal('');

  // Derived UI state
  totalParcels = computed(() =>
    this.parcels().length
  );

  delayedParcels = computed(() =>
    this.parcels().filter(
      parcel => parcel.status === 'DELAYED'
    ).length
  );

  // Facility changes
  private facility$ = toObservable(
    this.facilityContext.selectedFacility
  );

  // Retry changes
  private retryCount = signal(0);

  private retry$ = toObservable(this.retryCount);

  ngOnInit(): void {
    combineLatest([
      this.facility$,
      this.retry$
    ])
      .pipe(

        switchMap(([facilityId]) => {

          this.loading.set(true);
          this.errorMessage.set('');
          this.parcels.set([]);

          return this.parcelService
            .getParcels(facilityId)
            .pipe(

              catchError(error => {

                if (error.status === 0) {

                  this.errorMessage.set(
                    'Unable to connect to the server. Please check your connection.'
                  );

                } else if (error.status === 401) {

                  this.errorMessage.set(
                    'Your session is no longer valid.'
                  );

                } else if (error.status === 403) {

                  this.errorMessage.set(
                    'You do not have permission to access parcel information.'
                  );

                } else if (error.status >= 500) {

                  this.errorMessage.set(
                    'The server is temporarily unavailable. Please try again.'
                  );

                } else {

                  this.errorMessage.set(
                    'Unable to load parcels. Please try again.'
                  );

                }

                return of<Parcel[]>([]);

              }),

              finalize(() => {
                this.loading.set(false);
              })

            );

        }),

        takeUntilDestroyed(this.destroyRef)

      )
      .subscribe(data => {

        this.parcels.set(data);

      });

  }

  loadParcels(): void {

    this.retryCount.update(count => count + 1);

  }

}
