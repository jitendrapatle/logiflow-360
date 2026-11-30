
const express = require('express');
const cors = require('cors');
const db = require('./db.json');

const app = express();
const PORT = 3000;

app.use(cors({
  origin: [
    'http://localhost:4200',
    'http://localhost:4201',
    'http://localhost:4202'
  ]
}));

app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'UP',
    message: 'LogiFlow API is running'
  });
});

// Get facilities
app.get('/api/facilities', (req, res) => {
  res.json(db.facilities);
});

// Get parcels with optional facility filter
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

// Get parcel by ID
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

// Start backend server
app.listen(PORT, () => {
  console.log(
    `LogiFlow API running at http://localhost:${PORT}`
  );
});
