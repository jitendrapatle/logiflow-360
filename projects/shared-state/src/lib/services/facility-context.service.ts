import {
  Injectable,
  signal,
  computed
} from '@angular/core';

import type { Facility } from 'shared-models';

@Injectable({
  providedIn: 'root'
})
export class FacilityContextService {

  readonly facilities: readonly Facility[] = [
    {
      id: 'FAC-001',
      name: 'Pune Sorting Centre',
      city: 'Pune'
    },
    {
      id: 'FAC-002',
      name: 'Mumbai Distribution Hub',
      city: 'Mumbai'
    },
    {
      id: 'FAC-003',
      name: 'Delhi Parcel Centre',
      city: 'Delhi'
    }
  ];

  private readonly facilityId =
    signal<string>('FAC-001');

  readonly selectedFacilityId =
    this.facilityId.asReadonly();

  readonly selectedFacility = computed(() =>

    this.facilities.find(
      facility => facility.id === this.facilityId()
    ) ?? null

  );

  selectFacility(id: string): void {

    const exists = this.facilities.some(
      facility => facility.id === id
    );

    if (exists) {
      this.facilityId.set(id);
    }

  }

}