import { Routes } from '@angular/router';

import {
  loadRemoteRoutes
} from './core/federation/remote-loader';

export const routes: Routes = [

  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./features/home/home')
        .then(m => m.Home)
  },

  {
    path: 'dashboard',
    loadChildren: () =>
      loadRemoteRoutes(
        'mfe-dashboard',
        'Dashboard'
      )
  },

  {
    path: 'tracking',
    loadChildren: () =>
      loadRemoteRoutes(
        'mfe-tracking',
        'Parcel Tracking'
      )
  },

  {
    path: '**',
    redirectTo: ''
  }

];