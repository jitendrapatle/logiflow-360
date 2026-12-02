import { Component, inject } from '@angular/core';

import {
  RouterOutlet,
  RouterLink,
  RouterLinkActive
} from '@angular/router';
import {FacilityContextService, ParcelSelectionService} from 'shared-state'
@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  
  readonly facilityContext = inject(FacilityContextService);

  private parcelSelection = inject(ParcelSelectionService);

  readonly facilities = [
    {
      id: 'FAC-001',
      name: 'Pune Sorting Centre'
    },
    {
      id: 'FAC-002',
      name: 'Mumbai Distribution Hub'
    },
    {
      id: 'FAC-003',
      name: 'Delhi Parcel Centre'
    }
  ];

  onFacilityChange(facilityId: string): void {

    if (facilityId !== this.facilityContext.selectedFacility()) {

      this.facilityContext.setFacility(facilityId);

      this.parcelSelection.clearSelection();

    }

  }
  
}