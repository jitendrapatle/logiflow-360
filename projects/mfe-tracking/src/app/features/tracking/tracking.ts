
import {
  Component,
  OnInit,
  DestroyRef,
  inject,
  signal,
  computed
} from '@angular/core';

import { AsyncPipe } from '@angular/common';

import {
  FormControl,
  ReactiveFormsModule
} from '@angular/forms';

import {
  toObservable,
  takeUntilDestroyed
} from '@angular/core/rxjs-interop';

import {
  BehaviorSubject,
  combineLatest,
  debounceTime,
  distinctUntilChanged,
  startWith,
  switchMap,
  catchError,
  finalize,
  map,
  of
} from 'rxjs';

import type {
  ParcelStatus,
  ParcelQuery,
  ParcelResponse,
  ParcelSortField,
  SortOrder
} from 'shared-models';

import {
  AuthService,
  FacilityContextService,
  ParcelSelectionService
} from 'shared-state';

import { ParcelService } from '../../services/parcel';

@Component({
  selector: 'app-tracking',
  imports: [
    ReactiveFormsModule,
    AsyncPipe
  ],
  templateUrl: './tracking.html',
  styleUrl: './tracking.scss'
})
export class Tracking implements OnInit {

  private readonly parcelService =
    inject(ParcelService);

  private readonly facilityContext =
    inject(FacilityContextService);

  private readonly parcelSelection =
    inject(ParcelSelectionService);

  private readonly destroyRef =
    inject(DestroyRef);

  readonly authService = inject(AuthService);

  readonly selectedParcel$ =
    this.parcelSelection.selectedParcel$;

  // Form controls

  readonly searchControl = new FormControl('', {
    nonNullable: true
  });

  readonly statusControl =
    new FormControl<ParcelStatus | ''>('', {
      nonNullable: true
    });

  // UI state

  readonly response =
    signal<ParcelResponse | null>(null);

  readonly loading = signal(false);

  readonly errorMessage = signal('');

  // Table query state

  private readonly tableState =
    new BehaviorSubject<{
      page: number;
      pageSize: number;
      sortBy: ParcelSortField;
      sortOrder: SortOrder;
    }>({

      page: 1,
      pageSize: 5,
      sortBy: 'id',
      sortOrder: 'asc'

    });

  private readonly retrySubject =
    new BehaviorSubject(0);

  // Convert shared facility Signal to Observable

  private readonly facility$ = toObservable(
    this.facilityContext.selectedFacility
  );

  // Derived state

  readonly parcels = computed(
    () => this.response()?.items ?? []
  );

  readonly totalParcels = computed(
    () => this.response()?.totalRecords ?? 0
  );

  readonly totalPages = computed(
    () => this.response()?.totalPages ?? 0
  );

  readonly statistics = computed(
    () => this.response()?.statistics ?? null
  );

  readonly delayedParcels = computed(
    () => this.statistics()?.delayed ?? 0
  );

  readonly page = computed(
    () => this.response()?.page ?? 1
  );

  readonly pageSize = computed(
    () => this.response()?.pageSize ?? 5
  );

  readonly firstRecord = computed(() =>

    this.parcels().length
      ? (this.page() - 1) * this.pageSize() + 1
      : 0

  );

  readonly lastRecord = computed(() =>

    this.parcels().length
      ? this.firstRecord() + this.parcels().length - 1
      : 0

  );

  ngOnInit(): void {

    const search$ = this.searchControl.valueChanges.pipe(

      map(value => value.trim().toLowerCase()),

      debounceTime(400),

      startWith(''),

      distinctUntilChanged()

    );

    const status$ = this.statusControl.valueChanges.pipe(

      startWith(this.statusControl.value),

      distinctUntilChanged()

    );

    combineLatest([

      this.facility$,

      search$,

      status$

    ]).pipe(

      // Restart table stream when filters change

      switchMap(([facilityId, search, status]) => {

        // Reset pagination before the new subscription

        this.tableState.next({

          ...this.tableState.value,

          page: 1

        });

        return combineLatest([

          this.tableState,

          this.retrySubject

        ]).pipe(

          map(([tableState]): ParcelQuery => ({

            facilityId,

            search,

            status,

            ...tableState

          })),

          // Cancel outdated HTTP requests

          switchMap(query => {

            this.loading.set(true);

            this.errorMessage.set('');

            this.response.set(null);

            return this.parcelService.getParcels(query).pipe(

              catchError(error => {

                console.error(error);

                this.errorMessage.set(
                  error.status === 403
                    ? 'You do not have permission to view parcels.'
                    : 'Unable to load parcels. Please try again.'
                );

                return of(null);

              }),

              finalize(() => {

                this.loading.set(false);

              })

            );

          })

        );

      }),

      takeUntilDestroyed(this.destroyRef)

    ).subscribe(response => {

      this.response.set(response);

    });

  }

  changePage(page: number): void {

    if (
      this.loading() ||
      page < 1 ||
      page > this.totalPages()
    ) {

      return;

    }

    this.tableState.next({

      ...this.tableState.value,

      page

    });

  }

  changePageSize(pageSize: number): void {

    this.tableState.next({

      ...this.tableState.value,

      pageSize,

      page: 1

    });

  }

  changeSort(sortBy: ParcelSortField): void {

    const current = this.tableState.value;

    const sortOrder: SortOrder =

      current.sortBy === sortBy &&
      current.sortOrder === 'asc'

        ? 'desc'
        : 'asc';

    this.tableState.next({

      ...current,

      sortBy,

      sortOrder,

      page: 1

    });

  }

  getSortDirection(field: ParcelSortField):
    'ascending' | 'descending' | 'none' {

    const current = this.tableState.value;

    if (current.sortBy !== field) {

      return 'none';

    }

    return current.sortOrder === 'asc'
      ? 'ascending'
      : 'descending';

  }

  retry(): void {

    this.retrySubject.next(
      this.retrySubject.value + 1
    );

  }

  resetFilters(): void {

    this.searchControl.setValue('');

    this.statusControl.setValue('');

  }

  clearSelection(): void {

    this.parcelSelection.clearSelection();

  }

}
