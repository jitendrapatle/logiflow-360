
const ROLE_PERMISSIONS = require(
  '../config/role-permissions'
);

// Role-based authorization
function authorizeRoles(...allowedRoles) {

  return (req, res, next) => {

    if (!req.user) {

      return res.status(401).json({
        message: 'Authentication is required'
      });

    }

    if (!allowedRoles.includes(req.user.role)) {

      return res.status(403).json({
        message: 'You do not have the required role'
      });

    }

    return next();

  };

}

// Permission-based authorization
function authorizePermission(requiredPermission) {

  return (req, res, next) => {

    if (!req.user) {

      return res.status(401).json({
        message: 'Authentication is required'
      });

    }

    const permissions =
      ROLE_PERMISSIONS[req.user.role] || [];

    if (!permissions.includes(requiredPermission)) {

      return res.status(403).json({
        message: 'You do not have the required permission'
      });

    }

    return next();

  };

}

module.exports = {

  authorizeRoles,

  authorizePermission

};
