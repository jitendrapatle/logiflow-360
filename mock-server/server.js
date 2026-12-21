
require('dotenv').config();
const {
  authorizeRoles,
  authorizePermission
} = require('./middleware/authorization.middleware');

const express = require('express');
const cors = require('cors');

const db = require('./db.json');

const authRoutes = require('./routes/auth.routes');

const {
  authenticateToken
} = require('./middleware/auth.middleware');

const app = express();

const PORT = process.env.PORT || 3000;

if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET is missing');
}

// Global middleware
app.use(cors({
  origin: [
    'http://localhost:4200',
    'http://localhost:4201',
    'http://localhost:4202'
  ]
}));

app.use(express.json());

// Public authentication routes
app.use('/api/auth', authRoutes);

// Public health API
app.get('/api/health', (req, res) => {

  res.json({
    status: 'UP',
    message: 'LogiFlow API is running'
  });

});

// Protected facilities API
app.get(
  '/api/facilities',
  authenticateToken,
  (req, res) => {

    res.json(db.facilities);

  }
);

// Protected parcels API


app.get(
  '/api/parcels',

  authenticateToken,

  authorizePermission('parcel:view'),

  (req, res) => {

    const {
      facilityId = '',
      search = '',
      status = '',
      page = '1',
      pageSize = '5',
      sortBy = 'id',
      sortOrder = 'asc'
    } = req.query;

    const currentPage = Number(page);
    const limit = Number(pageSize);

    const allowedSortFields = [
      'id',
      'destination',
      'location',
      'status'
    ];

    const allowedStatuses = [
      'IN_TRANSIT',
      'DELAYED',
      'DISPATCHED',
      'PROCESSING',
      'DELIVERED'
    ];

    // 1. Validate query parameters

    if (
      !Number.isSafeInteger(currentPage) ||
      currentPage < 1 ||
      !Number.isSafeInteger(limit) ||
      limit < 1 ||
      limit > 100 ||
      !allowedSortFields.includes(sortBy) ||
      !['asc', 'desc'].includes(sortOrder) ||
      typeof search !== 'string' ||
      typeof facilityId !== 'string' ||
      typeof status !== 'string' ||
      (status && !allowedStatuses.includes(status))
    ) {

      return res.status(400).json({
        message: 'Invalid query parameters'
      });

    }

    // 2. Copy original records

    let parcels = [...db.parcels];

    // 3. Facility filter

    if (facilityId) {

      parcels = parcels.filter(
        parcel => parcel.facilityId === facilityId
      );

    }

    // 4. Search filter

    const searchText = search.trim().toLowerCase();

    if (searchText) {

      parcels = parcels.filter(parcel =>

        parcel.id.toLowerCase().includes(searchText) ||

        parcel.destination.toLowerCase()
          .includes(searchText) ||

        parcel.location.toLowerCase()
          .includes(searchText)

      );

    }

    // 5. Status filter

    if (status) {

      parcels = parcels.filter(
        parcel => parcel.status === status
      );

    }

    // 6. Calculate statistics before pagination

    const statistics = {

      total: parcels.length,

      inTransit: parcels.filter(
        p => p.status === 'IN_TRANSIT'
      ).length,

      delayed: parcels.filter(
        p => p.status === 'DELAYED'
      ).length,

      dispatched: parcels.filter(
        p => p.status === 'DISPATCHED'
      ).length,

      processing: parcels.filter(
        p => p.status === 'PROCESSING'
      ).length,

      delivered: parcels.filter(
        p => p.status === 'DELIVERED'
      ).length

    };

    // 7. Sorting

    parcels.sort((a, b) => {

      const comparison = String(a[sortBy])
        .localeCompare(String(b[sortBy]));

      const result =
        comparison || a.id.localeCompare(b.id);

      return sortOrder === 'asc'
        ? result
        : -result;

    });

    // 8. Pagination

    const totalRecords = parcels.length;

    const totalPages = Math.ceil(
      totalRecords / limit
    );

    const startIndex = (currentPage - 1) * limit;

    const paginatedParcels = parcels.slice(
      startIndex,
      startIndex + limit
    );

    // 9. Final response

    return res.json({

      items: paginatedParcels,

      totalRecords,

      totalPages,

      page: currentPage,

      pageSize: limit,

      statistics

    });

  }
);


// Protected parcel details API

app.get(

  '/api/parcels/:id',

  authenticateToken,

  authorizePermission('parcel:view'),

  (req, res) => {

    const parcel = db.parcels.find(
      item => item.id === req.params.id
    );

    if (!parcel) {

      return res.status(404).json({
        message: 'Parcel not found'
      });

    }

    res.json(parcel);

  }

);


app.get(

  '/api/dashboard/summary',

  authenticateToken,

  authorizePermission('dashboard:view'),

  (req, res) => {

    res.json({

      totalParcels: db.parcels.length,

      delayedParcels: db.parcels.filter(
        parcel => parcel.status === 'DELAYED'
      ).length,

      dispatchedParcels: db.parcels.filter(
        parcel => parcel.status === 'DISPATCHED'
      ).length,

      totalFacilities: db.facilities.length

    });

  }

);


app.get(

  '/api/admin/summary',

  authenticateToken,

  authorizePermission('admin:summary'),

  (req, res) => {

    res.json({

      totalFacilities: db.facilities.length,

      totalParcels: db.parcels.length,

      delayedParcels: db.parcels.filter(
        parcel => parcel.status === 'DELAYED'
      ).length

    });

  }

);


app.listen(PORT, () => {

  console.log(
    `LogiFlow API running at http://localhost:${PORT}`
  );

});
