
const ROLE_PERMISSIONS = {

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

module.exports = ROLE_PERMISSIONS;
