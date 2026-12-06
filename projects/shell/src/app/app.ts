
import {
  Component,
  inject
} from '@angular/core';

import {
  Router,
  RouterOutlet,
  RouterLink,
  RouterLinkActive
} from '@angular/router';

import {
  AuthService,
  FacilityContextService,
  ParcelSelectionService
} from 'shared-state';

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

  readonly authService = inject(AuthService);

  readonly facilityContext = inject(
    FacilityContextService
  );

  private readonly parcelSelection = inject(
    ParcelSelectionService
  );

  private readonly router = inject(Router);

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

    if (
      facilityId !==
      this.facilityContext.selectedFacility()
    ) {

      this.facilityContext.setFacility(facilityId);

      this.parcelSelection.clearSelection();

    }

  }

  logout(): void {

    this.authService.logout();

    this.parcelSelection.clearSelection();

    this.facilityContext.setFacility('FAC-001');

    void this.router.navigate(['/login']);

  }

}
