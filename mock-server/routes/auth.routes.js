
const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const users = require('../users');

const router = express.Router();

router.post('/login', async (req, res) => {

  try {

    const { email, password } = req.body;

    // Step 1: Validate request
    if (
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        message: 'Email and password are required'
      });
    }

    // Step 2: Find user
    const user = users.find(
      item => item.email === email.trim().toLowerCase()
    );

    // Step 3: Validate password
    if (
      !user ||
      !(await bcrypt.compare(password, user.passwordHash))
    ) {
      return res.status(401).json({
        message: 'Invalid email or password'
      });
    }

    // Step 4: Generate JWT
    const token = jwt.sign(
      {
        sub: user.id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        algorithm: 'HS256',
        expiresIn: process.env.JWT_EXPIRES_IN || '1h'
      }
    );

    
    // Step 5: Send response
    return res.status(200).json({

      message: 'Login successful',

      token,

      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }

    });

  } catch (error) {

    console.error('Login error:', error.message);

    return res.status(500).json({
      message: 'Internal server error'
    });

  }

});

module.exports = router;
