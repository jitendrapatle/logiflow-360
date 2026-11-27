import { Routes } from '@angular/router';
import { loadRemoteModule } from
  '@angular-architects/native-federation';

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
      loadRemoteModule(
        'mfe-dashboard',
        './Routes'
      ).then(m => m.routes)
  },

  {
    path: '**',
    redirectTo: ''
  }

];