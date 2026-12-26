
import {
  Injectable,
  inject
} from '@angular/core';

import {
  HttpClient,
  HttpParams
} from '@angular/common/http';

import { Observable } from 'rxjs';

import type {
  Parcel,
  ParcelQuery,
  ParcelResponse
} from 'shared-models';

import { API_BASE_URL } from 'shared-state';

@Injectable({
  providedIn: 'root'
})
export class ParcelService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl =
    `${API_BASE_URL}/parcels`;

  getParcels(
    query: ParcelQuery
  ): Observable<ParcelResponse> {

    let params = new HttpParams()

      .set('page', query.page)

      .set('pageSize', query.pageSize)

      .set('sortBy', query.sortBy)

      .set('sortOrder', query.sortOrder);

    if (query.facilityId) {

      params = params.set(
        'facilityId',
        query.facilityId
      );

    }

    if (query.search) {

      params = params.set(
        'search',
        query.search
      );

    }

    if (query.status) {

      params = params.set(
        'status',
        query.status
      );

    }

    return this.http.get<ParcelResponse>(
      this.apiUrl,
      { params }
    );

  }

  getParcelById(
    id: string
  ): Observable<Parcel> {

    return this.http.get<Parcel>(
      `${this.apiUrl}/${id}`
    );

  }

}
