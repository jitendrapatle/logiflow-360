
import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FacilityContextService {

  selectedFacility = signal<string>('FAC-001');

  setFacility(facilityId: string): void {

    this.selectedFacility.set(facilityId);

  }

}
