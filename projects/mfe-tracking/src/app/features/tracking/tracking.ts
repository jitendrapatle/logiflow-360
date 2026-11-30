import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
 import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import type { Parcel } from 'shared-models';

import {
  ParcelSelectionService,
  FacilityContextService
} from 'shared-state';
import { ParcelService } from '../../services/parcel';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-tracking',
  imports: [],
  templateUrl: './tracking.html',
  styleUrl: './tracking.scss',
})
export class Tracking implements OnInit{
  readonly facilityContext =  inject(FacilityContextService);
  
  private readonly parcelSelection = inject(ParcelSelectionService);
  private readonly parcelService = inject(ParcelService)
  private readonly destroyRef = inject(DestroyRef)
  readonly selectedParcel$ = this.parcelSelection.selectedParcel$;


  readonly parcels = signal<Parcel[]>([]);
  loading = signal<boolean>(false);
  errorMessage = signal('');


  ngOnInit(): void {
    this.loadParcels();
  }

  loadParcels(){
    if(this.loading()){
      return
    }
    this.loading.set(true);
    this.errorMessage.set('');

    this.parcelService.getParcels().pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(()=>{
        this.loading.set(false)
      })
    )
    .subscribe({
      next: (data)=>{
        this.parcels.set(data)
      },
      error: (error)=>{
        console.error(error);
        this.errorMessage.set('Unable to load parcels. Please try again.');
        
      }
    });
  }

  clearSelection(): void {
    this.parcelSelection.clearSelection();
  }
}
