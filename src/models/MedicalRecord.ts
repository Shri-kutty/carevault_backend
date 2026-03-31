import mongoose from 'mongoose';

const medicalRecordSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  uploadedFileUrl: { type: String, required: true },
  fileType: { type: String, required: true },
  notes: { type: String },
  visitDate: { type: Date, default: Date.now },
  nextVisitDate: { type: Date },
  extractedText: { type: String },
  structuredData: { type: mongoose.Schema.Types.Mixed },
  ocrConfidence: { type: Number },
  status: { 
    type: String, 
    enum: ['pending_verification', 'verified', 'rejected'], 
    default: 'pending_verification' 
  },
  verifiedByDoctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

export default mongoose.model('MedicalRecord', medicalRecordSchema);
