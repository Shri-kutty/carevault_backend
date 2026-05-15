import { Request, Response } from 'express';
import User from '../models/User';

export const getPendingUsers = async (req: Request, res: Response) => {
  try {
    const users = await User.find({ accountStatus: 'pending' }).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const approveUser = async (req: Request | any, res: Response) => {
  try {
    const { userId, status } = req.body; // status: 'approved' | 'rejected'

    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const user = await User.findByIdAndUpdate(
      userId,
      {
        accountStatus: status,
        approvedBy: req.user.id,
        approvedAt: new Date()
      },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getUsersByRole = async (req: Request, res: Response) => {
  try {
    const { role } = req.params;
    const users = await User.find({ role, accountStatus: 'approved' }).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getRecentUsers = async (req: Request, res: Response) => {
  try {
    const users = await User.find({ accountStatus: 'approved' })
      .select('-password')
      .sort({ updatedAt: -1 })
      .limit(8);
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
export const getAdminDashboardData = async (req: Request, res: Response) => {
  try {
    const [pendingCount, doctors, patients] = await Promise.all([
      User.countDocuments({ accountStatus: 'pending' }),
      User.find({ role: 'doctor', accountStatus: 'approved' }).sort({ approvedAt: -1 }).limit(5).select('-password'),
      User.find({ role: 'patient', accountStatus: 'approved' }).sort({ approvedAt: -1 }).limit(5).select('-password')
    ]);

    const doctorCount = await User.countDocuments({ role: 'doctor', accountStatus: 'approved' });
    const patientCount = await User.countDocuments({ role: 'patient', accountStatus: 'approved' });

    res.json({
      counts: {
        pending: pendingCount,
        doctors: doctorCount,
        patients: patientCount
      },
      recentDoctors: doctors,
      recentPatients: patients
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
