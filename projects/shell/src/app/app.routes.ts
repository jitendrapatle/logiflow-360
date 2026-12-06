import { Routes } from '@angular/router';

import { loadRemoteModule } from
  '@angular-architects/native-federation';

import { RemoteUnavailable } from
  './shared/remote-unavailable/remote-unavailable';

export const routes: Routes = [

  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./features/home/home')
        .then(m => m.Home)
  },
  {
    path: 'login',
    loadComponent : ()=>
      import('./features/login/login').then(m=> m.Login)
  },

  {
    path: 'dashboard',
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