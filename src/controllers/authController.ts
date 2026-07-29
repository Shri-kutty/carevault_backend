import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User';

export const register = async (req: Request, res: Response) => {
  try {
    const { name, username, email, password, role, licenseNumber, specialization, hospitalName } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Initial account status
    // Admin needs manual creation or direct approval, but we assume first user can be admin or we need a seeder
    const accountStatus = role === 'patient' ? 'approved' : 'pending';

    const user = new User({
      name,
      username,
      email,
      password: hashedPassword,
      role,
      accountStatus,
      licenseNumber: role === 'doctor' ? licenseNumber : undefined,
      specialization: role === 'doctor' ? specialization : undefined,
      hospitalName: role === 'doctor' ? hospitalName : undefined,
    });

    await user.save();

    res.status(201).json({ message: 'User registered successfully', user: { id: user._id, role: user.role, status: user.accountStatus } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    if (user.accountStatus !== 'approved') {
      return res.status(403).json({ message: `Account is ${user.accountStatus}. Please contact admin.` });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user._id, name: user.name, role: user.role, accountStatus: user.accountStatus },
      process.env.JWT_SECRET as string,
      { expiresIn: '1d' }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        accountStatus: user.accountStatus
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getMe = async (req: Request | any, res: Response) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
