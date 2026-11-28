import {
  Component,
  inject
} from '@angular/core';

import {
  RouterOutlet,
  RouterLink,
  RouterLinkActive
} from '@angular/router';

import {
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

  readonly facilityContext =
    inject(FacilityContextService);

  private readonly parcelSelection =
    inject(ParcelSelectionService);

  onFacilityChange(id: string): void {

    if (id !== this.facilityContext.selectedFacilityId()) {

      this.facilityContext.selectFacility(id);

      this.parcelSelection.clearSelection();

    }

  }

}