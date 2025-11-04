import { verifyToken } from '../utils/jwt.js';
import Employee from '../models/Employee.js';

export const protect = async (req, res, next) => {
  let token;

  // Check if token exists in headers
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized. Please login to access this resource'
    });
  }

  try {
    // Verify token
    const decoded = verifyToken(token);

    // Get employee from token
    req.employee = await Employee.findById(decoded.id).select('-password');

    if (!req.employee) {
      return res.status(401).json({
        success: false,
        message: 'Employee not found'
      });
    }

    if (!req.employee.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Account is deactivated'
      });
    }

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized. Invalid token'
    });
  }
};