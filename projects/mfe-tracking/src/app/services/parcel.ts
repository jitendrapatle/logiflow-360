import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Parcel } from 'shared-models'
@Injectable({
  providedIn: 'root',
})
export class ParcelService  {
  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:3000/api/parcels';

  getParcels():Observable<Parcel[]>{
    return this.http.get<Parcel[]>(this.apiUrl)
  }
  getParcelsById(id:string):Observable<Parcel>{
    return this.http.get<Parcel>(
      `{this.apiUrl}/${id}`
    ); 
  }
}
