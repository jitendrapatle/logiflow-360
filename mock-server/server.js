
require('dotenv').config();

const express = require('express');
const cors = require('cors');

const db = require('./db.json');
const authRoutes = require('./routes/auth.routes');

const app = express();

const PORT = process.env.PORT || 3000;

if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET is missing');
}

// Middleware
app.use(cors({
  origin: [
    'http://localhost:4200',
    'http://localhost:4201',
    'http://localhost:4202'
  ]
}));

app.use(express.json());

// Authentication routes
app.use('/api/auth', authRoutes);

// Health API
app.get('/api/health', (req, res) => {

  res.json({
    status: 'UP',
    message: 'LogiFlow API is running'
  });

});

// Facilities API
app.get('/api/facilities', (req, res) => {

  res.json(db.facilities);

});

// Parcels API
app.get('/api/parcels', (req, res) => {

  const facilityId = req.query.facilityId;

  let parcels = db.parcels;

  if (facilityId) {

    parcels = parcels.filter(
      parcel => parcel.facilityId === facilityId
    );

  }

  res.json(parcels);

});

// Parcel details API
app.get('/api/parcels/:id', (req, res) => {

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

});

app.listen(PORT, () => {

  console.log(
    `LogiFlow API running at http://localhost:${PORT}`
  );

});
