
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Parcel } from 'shared-models';
import { API_BASE_URL } from 'shared-state';

@Injectable({
  providedIn: 'root'
})
export class ParcelService {

  private http = inject(HttpClient);

  private readonly apiUrl =
     `${API_BASE_URL}/parcels`;

  getParcels(facilityId?: string): Observable<Parcel[]> {

    let params = new HttpParams();

    if (facilityId) {
      params = params.set('facilityId', facilityId);
    }

    return this.http.get<Parcel[]>(this.apiUrl, {
      params
    });

  }

  getParcelById(id: string): Observable<Parcel> {

    return this.http.get<Parcel>(
      `${this.apiUrl}/${id}`
    );

  }

}
