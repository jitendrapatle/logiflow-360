
const bcrypt = require('bcryptjs');

const users = [
  {
    id: 'USR-001',
    name: 'System Administrator',
    email: 'admin@logiflow.com',
    passwordHash: bcrypt.hashSync('Admin@123', 10),
    role: 'ADMIN'
  },
  {
    id: 'USR-002',
    name: 'Facility Supervisor',
    email: 'supervisor@logiflow.com',
    passwordHash: bcrypt.hashSync('Supervisor@123', 10),
    role: 'SUPERVISOR'
  },
  {
    id: 'USR-003',
    name: 'Parcel Operator',
    email: 'operator@logiflow.com',
    passwordHash: bcrypt.hashSync('Operator@123', 10),
    role: 'OPERATOR'
  }
];

module.exports = users;
