import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ParcelSelectionService {

 

  private readonly selectedParcelSubject = new BehaviorSubject<string|null>(null);

  readonly selectedParcel$ = this.selectedParcelSubject.asObservable();
 

  selectParcel(parcelId:string): void{
    this.selectedParcelSubject.next(parcelId)
  }
  clearSelection():void{
    this.selectedParcelSubject.next(null)
  }
  
}