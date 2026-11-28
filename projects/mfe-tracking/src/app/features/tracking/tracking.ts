import { Component, inject } from '@angular/core';

import { AsyncPipe } from '@angular/common';

import type { Parcel } from 'shared-models';

import {
  ParcelSelectionService,
  FacilityContextService
} from 'shared-state';

@Component({
  selector: 'app-tracking',
  imports: [AsyncPipe],
  templateUrl: './tracking.html',
  styleUrl: './tracking.scss',
})
export class Tracking {
  readonly facilityContext =  inject(FacilityContextService);
  
  private readonly parcelSelection = inject(ParcelSelectionService);

  readonly selectedParcel$ = this.parcelSelection.selectedParcel$;


  readonly parcels: Parcel[] = [
    {
      id: 'PCL-1001',
      destination: 'Mumbai',
      location: 'Sorting Zone A',
      status: 'IN_TRANSIT',
    },
    {
      id: 'PCL-1002',
      destination: 'Delhi',
      location: 'Conveyor CV-102',
      status: 'DELAYED',
    },
    {
      id: 'PCL-1003',
      destination: 'Bangalore',
      location: 'Dispatch Zone B',
      status: 'DISPATCHED',
    },
    {
      id: 'PCL-1004',
      destination: 'Hyderabad',
      location: 'Scanning Zone C',
      status: 'PROCESSING',
    },
  ];

  clearSelection(): void {
    this.parcelSelection.clearSelection();
  }
}
