
import type {
  NavigationItem
} from 'shared-models';

export const NAVIGATION_ITEMS:
  readonly NavigationItem[] = [

    {
      label: 'Home',
      route: '/'
    },

    {
      label: 'Dashboard',
      route: '/dashboard',
      permission: 'dashboard:view'
    },

    {
      label: 'Tracking',
      route: '/tracking',
      permission: 'parcel:view'
    },

    {
      label: 'Equipment',
      route: '/equipment',
      permission: 'equipment:view',
      disabled: true
    },

    {
      label: 'Alerts',
      route: '/alerts',
      permission: 'alerts:view',
      disabled: true
    },

    {
      label: 'User Management',
      route: '/users',
      permission: 'users:manage',
      disabled: true
    }

  ];
