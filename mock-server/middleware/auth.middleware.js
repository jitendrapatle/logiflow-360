
const jwt = require('jsonwebtoken');

const users = require('../users');

function authenticateToken(req, res, next) {

  // Step 1: Read Authorization header
  const authHeader = req.headers.authorization;

  // Step 2: Validate Bearer token format
  if (!authHeader) {

    return res.status(401).json({
      message: 'Authentication token is required'
    });

  }

  const [scheme, token, extra] =
    authHeader.trim().split(/\s+/);

  if (
    scheme.toLowerCase() !== 'bearer' ||
    !token ||
    extra
  ) {

    return res.status(401).json({
      message: 'Invalid authorization format'
    });

  }

  try {

    // Step 3: Verify JWT signature and expiration
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET,
      {
        algorithms: ['HS256']
      }
    );

    // Step 4: Find authenticated user
    const user = users.find(
      item => item.id === decoded.sub
    );

    if (!user) {

      return res.status(401).json({
        message: 'User no longer exists'
      });

    }

    // Step 5: Attach authenticated user
    req.user = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    };

    // Step 6: Continue to protected API
    return next();

  } catch (error) {

    if (error.name === 'TokenExpiredError') {

      return res.status(401).json({
        message: 'Authentication token has expired'
      });

    }

    return res.status(401).json({
      message: 'Invalid authentication token'
    });

  }

}

module.exports = {
  authenticateToken
};
