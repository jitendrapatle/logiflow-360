import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: ()=>
      import('./features/tracking/tracking').then(m => m.Tracking)
  }
];
