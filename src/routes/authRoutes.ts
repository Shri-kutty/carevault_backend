import express from 'express';
import { register, login, getMe } from '../controllers/authController';
import { getPendingUsers, approveUser, getUsersByRole, getRecentUsers, getAdminDashboardData } from '../controllers/userController';
import { authenticate, authorizeRole } from '../middleware/auth';
import { upload } from '../middleware/upload';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', authenticate, getMe);

// Directory routes
router.get('/users/:role', authenticate, (req: any, res, next) => {
  if (req.user.role === 'admin' || req.user.role === 'patient') {
    return getUsersByRole(req, res);
  }
  res.status(403).json({ message: 'Unauthorized' });
});

router.get('/dashboard-data', authenticate, authorizeRole('admin'), getAdminDashboardData);
router.get('/pending-users', authenticate, authorizeRole('admin'), getPendingUsers);
router.get('/recent-users', authenticate, authorizeRole('admin'), getRecentUsers);
router.put('/approve-user', authenticate, authorizeRole('admin'), approveUser);

export default router;
