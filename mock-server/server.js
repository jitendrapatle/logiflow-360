
require('dotenv').config();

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
  (req, res) => {

    const id = req.params.id;

    const parcel = db.parcels.find(
      parcel => parcel.id === id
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

  '/api/admin/summary',

  authenticateToken,

  (req, res) => {

    if (req.user.role !== 'ADMIN') {

      return res.status(403).json({
        message: 'Administrator access is required'
      });

    }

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
