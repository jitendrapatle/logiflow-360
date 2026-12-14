import { Routes } from '@angular/router';

import { loadRemoteModule } from
  '@angular-architects/native-federation';

import { RemoteUnavailable } from
  './shared/remote-unavailable/remote-unavailable';
import { authGuard, guestGuard, roleGuard } from 'shared-state';

export const routes: Routes = [

  {
    path: '',
    pathMatch: 'full',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/home/home')
        .then(m => m.Home)
  },
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./features/login/login').then(m => m.Login)
  },

  {
    path: 'dashboard',

    canMatch: [
      roleGuard(['ADMIN', 'SUPERVISOR'])
    ],

    loadChildren: () =>
      loadRemoteModule('mfe-dashboard', './Routes')
        .then(m => m.routes)
        .catch(error => {

          console.error(error);

          return [
            {
              path: '',
              component: RemoteUnavailable
            }
          ];

        })
  },

  {
    path: 'tracking',
    canMatch: [
      roleGuard(['ADMIN', 'SUPERVISOR', 'OPERATOR'])
    ],
    loadChildren: () =>
      loadRemoteModule('mfe-tracking', './Routes')
        .then(m => m.routes)
        .catch(error => {

          console.error(error);

          return [
            {
              path: '',
              component: RemoteUnavailable
            }
          ];

        })
  },
  {
    path: 'unauthorized',

    canActivate: [authGuard],

    loadComponent: () =>
      import('./shared/unauthorized/unauthorized')
        .then(m => m.Unauthorized)
  },
  {
    path: '**',
    redirectTo: ''
  }

];




/////////

// import { Routes } from '@angular/router';

// import {
//   loadRemoteRoutes
// } from './core/federation/remote-loader';

// export const routes: Routes = [

//   {
//     path: '',
//     pathMatch: 'full',
//     loadComponent: () =>
//       import('./features/home/home')
//         .then(m => m.Home)
//   },

//   {
//     path: 'dashboard',
//     loadChildren: () =>
//       loadRemoteRoutes(
//         'mfe-dashboard',
//         'Dashboard'
//       )
//   },

//   {
//     path: 'tracking',
//     loadChildren: () =>
//       loadRemoteRoutes(
//         'mfe-tracking',
//         'Parcel Tracking'
//       )
//   },

//   {
//     path: '**',
//     redirectTo: ''
//   }

// ];