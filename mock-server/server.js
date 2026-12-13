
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

    const facilityId = req.query.facilityId;

    let parcels = db.parcels;

    if (facilityId) {

      parcels = parcels.filter(
        parcel => parcel.facilityId === facilityId
      );

    }

    res.json(parcels);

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
