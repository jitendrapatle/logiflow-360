import type { Routes } from '@angular/router';

import { loadRemoteModule } from
  '@angular-architects/native-federation';

interface RemoteRoutes {

  routes: Routes;

}

export async function loadRemoteRoutes(

  remoteName: string,
  featureName: string

): Promise<Routes> {

  try {

    const remote: RemoteRoutes =
      await loadRemoteModule(
        remoteName,
        './Routes'
      );

    if (!Array.isArray(remote.routes)) {

      throw new Error(
        `Invalid routes exported by ${remoteName}`
      );

    }

    return remote.routes;

  } catch (error) {

    console.error(
      `Failed to load remote: ${remoteName}`,
      error
    );

    return [
      {
        path: '',
        loadComponent: () =>
          import(
            '../../shared/remote-unavailable/remote-unavailable'
          ).then(m => m.RemoteUnavailable),

        data: {
          featureName
        }
      },
      {
        path: '**',
        redirectTo: ''
      }
    ];

  }

}