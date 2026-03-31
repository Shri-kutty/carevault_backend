import mongoose from 'mongoose';

const consentSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  granted: { type: Boolean, default: false },
  expiryDate: { type: Date }
}, { timestamps: true });

export default mongoose.model('Consent', consentSchema);
