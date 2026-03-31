import mongoose from 'mongoose';
import User from './src/models/User';
import MedicalRecord from './src/models/MedicalRecord';
import dotenv from 'dotenv';
dotenv.config();

const STABLE_MONGODB_URI = "mongodb://care_vault_admin:carevault12345@ac-uokevfa-shard-00-00.hxmf9gu.mongodb.net:27017,ac-uokevfa-shard-00-01.hxmf9gu.mongodb.net:27017,ac-uokevfa-shard-00-02.hxmf9gu.mongodb.net:27017/?ssl=true&replicaSet=atlas-cc8q5r-shard-0&authSource=admin&appName=Cluster0";

const verifyData = async () => {
  try {
    await mongoose.connect(STABLE_MONGODB_URI);
    console.log("Connected to MongoDB...");

    const patients = await User.find({ role: 'patient' });
    console.log("Registered Patients:");
    patients.forEach(p => console.log(`- Name: "${p.name}", Email: "${p.email}"`));

    const records = await MedicalRecord.find({ status: 'pending_verification' }).populate('patientId');
    console.log("\nPending Records:");
    records.forEach(r => {
      const patient = r.patientId as any;
      console.log(`- RecordID: ${r._id}, Patient: "${patient?.name}", Data:`, r.structuredData ? "Populated" : "EMPTY");
      if (r.structuredData) {
         console.log("  Diagnosis:", r.structuredData.diagnosis);
         console.log("  Medications Count:", r.structuredData.medications?.length);
      }
    });

    mongoose.disconnect();
  } catch (err) {
    console.error("Error:", err);
  }
};

verifyData();
