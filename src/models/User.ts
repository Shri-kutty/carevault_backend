import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'doctor', 'patient'], required: true },
  accountStatus: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  licenseNumber: { type: String },
  specialization: { type: String },
  hospitalName: { type: String },
  approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  approvedAt: { type: Date },
}, { timestamps: true });

export default mongoose.model('User', userSchema);
