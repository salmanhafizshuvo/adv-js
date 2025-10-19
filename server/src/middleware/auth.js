const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { ROLE_PRIORITY } = require('../utils/roles');

function authRequired() {
  return async function (req, res, next) {
    try {
      const header = req.headers.authorization || '';
      const token = header.startsWith('Bearer ') ? header.slice(7) : null;
      if (!token) return res.status(401).json({ message: 'Unauthorized' });
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(payload.id).lean();
      if (!user || user.isActive === false) {
        return res.status(401).json({ message: 'Unauthorized' });
      }
      req.user = user;
      next();
    } catch (err) {
      return res.status(401).json({ message: 'Invalid token' });
    }
  };
}

function requireRole(minRole) {
  return function (req, res, next) {
    if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
    const userPriority = ROLE_PRIORITY[req.user.role] || 0;
    const minPriority = ROLE_PRIORITY[minRole] || 999;
    if (userPriority < minPriority) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    next();
  };
}

module.exports = { authRequired, requireRole };
