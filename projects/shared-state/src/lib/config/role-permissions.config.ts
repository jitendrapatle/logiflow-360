
import type {
  UserRole,
  Permission
} from 'shared-models';

export const ROLE_PERMISSIONS:
  Record<UserRole, readonly Permission[]> = {

  ADMIN: [

    'dashboard:view',

    'parcel:view',

    'parcel:investigate',

    'parcel:update',

    'equipment:view',

    'alerts:view',

    'users:manage',

    'admin:summary'

  ],

  SUPERVISOR: [

    'dashboard:view',

    'parcel:view',

    'parcel:investigate',

    'equipment:view',

    'alerts:view'

  ],

  OPERATOR: [

    'parcel:view',

    'parcel:update'

  ]

};
