
import {
  Component,
  inject,
  computed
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

import {
  NAVIGATION_ITEMS
} from './config/navigation.config';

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

  readonly navigationItems = computed(() => {

    if (!this.authService.isLoggedIn()) {

      return [];

    }

    return NAVIGATION_ITEMS.filter(item =>

      !item.permission ||

      this.authService.hasPermission(item.permission)

    );

  });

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

    void this.router.navigate(['/login'], {
      replaceUrl: true
    });

  }

}
