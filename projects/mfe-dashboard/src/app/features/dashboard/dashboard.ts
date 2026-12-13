import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  ParcelSelectionService,
  FacilityContextService,
  AuthService
} from 'shared-state';
interface DashboardMetric {
  label: string;
  value: number;
  unit: string;
}

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {

  constructor() {

  }
  readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly parcelSelection = inject(ParcelSelectionService)
  readonly facilityContext = inject(FacilityContextService);

  readonly metrics: DashboardMetric[] = [
    {
      label: 'Parcels Processed',
      value: 24580,
      unit: 'parcels'
    },
    {
      label: 'Sorting Efficiency',
      value: 98.4,
      unit: '%'
    },
    {
      label: 'Active Equipment',
      value: 42,
      unit: 'units'
    },
    {
      label: 'Critical Alerts',
      value: 3,
      unit: 'alerts'
    }
  ];

  investigateParcel(parcelId: string): void {

    if (
      !this.authService.hasValidSession() ||
      !this.authService.hasPermission('parcel:investigate')
    ) {

      return;

    }

    this.parcelSelection.selectParcel(parcelId);

    void this.router.navigate(['/tracking']);

  }
}