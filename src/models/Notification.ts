import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  message: { type: String, required: true },
  read: { type: Boolean, default: false },
  type: { type: String, enum: ['record_approved', 'record_rejected'], required: true },
  recordId: { type: mongoose.Schema.Types.ObjectId, ref: 'MedicalRecord' },
}, { timestamps: true });

export default mongoose.model('Notification', notificationSchema);
