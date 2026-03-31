import mongoose from 'mongoose';

const accessLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  recordId: { type: mongoose.Schema.Types.ObjectId, ref: 'MedicalRecord' },
  action: { type: String, enum: ['view', 'upload', 'verify', 'share'], required: true },
  timestamp: { type: Date, default: Date.now }
});

export default mongoose.model('AccessLog', accessLogSchema);
