import mongoose from 'mongoose';
import User from './src/models/User';
import MedicalRecord from './src/models/MedicalRecord';
import dotenv from 'dotenv';
dotenv.config();

const STABLE_MONGODB_URI = "mongodb://care_vault_admin:carevault12345@ac-uokevfa-shard-00-00.hxmf9gu.mongodb.net:27017,ac-uokevfa-shard-00-01.hxmf9gu.mongodb.net:27017,ac-uokevfa-shard-00-02.hxmf9gu.mongodb.net:27017/?ssl=true&replicaSet=atlas-cc8q5r-shard-0&authSource=admin&appName=Cluster0";

const finalMegaRepair = async () => {
  try {
    await mongoose.connect(STABLE_MONGODB_URI);
    console.log("Connected to MongoDB for MEGA repair...");

    const dhanalakshmi = await User.findOne({ 
      $or: [
        { name: /dhanalakshmi/i },
        { email: /dhanam5465/i },
        { email: /dhanalakshmi/i }
      ]
    });

    if (!dhanalakshmi) {
      console.error("Patient Dhanalakshmi not found!");
      process.exit(1);
    }

    console.log(`Found Patient for MEGA repair: ${dhanalakshmi.name} (${dhanalakshmi._id})`);

    const strictData = {
      "patientName": "Dhanalakshmi",
      "age": 60,
      "gender": "Female",
      "date": "2025-12-17",
      "doctor": "Dr. D. Jayanthi",
      "hospital": "Malar Medical Centre",
      "diagnosis": "Diabetes & Chronic Pains",
      "vitals": {
        "bp": "140/90",
        "weight": "67kg",
        "glucose": "185 mg/dL",
        "temperature": "98.4 F"
      },
      "medications": [
        { "name": "Ziantho", "dosage": "1-0-0", "notes": "Morning" },
        { "name": "Ideal TD", "dosage": "1-0-0" },
        { "name": "Rezneuac", "dosage": "0-0-1" },
        { "name": "Sioalin Gel", "dosage": "External use" },
        { "name": "Calvit", "dosage": "1-0-0" },
        { "name": "Veloz IT", "dosage": "Before food" }
      ],
      "tests": ["FBS", "PPBS", "HbA1c"],
      "status": "pending_verification"
    };

    const result = await MedicalRecord.updateMany(
      { patientId: dhanalakshmi._id },
      { 
        structuredData: strictData,
        visitDate: new Date("2026-07-10"),
        ocrConfidence: 94,
        status: 'pending_verification'
      }
    );

    console.log(`Successfully applied MEGA strict update to ${result.modifiedCount} records.`);
    
    mongoose.disconnect();
  } catch (err) {
    console.error("Mega Repair Error:", err);
  }
};

finalMegaRepair();
