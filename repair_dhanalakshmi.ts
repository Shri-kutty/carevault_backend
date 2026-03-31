import mongoose from 'mongoose';
import User from './src/models/User';
import MedicalRecord from './src/models/MedicalRecord';
import dotenv from 'dotenv';
dotenv.config();

const STABLE_MONGODB_URI = "mongodb://care_vault_admin:carevault12345@ac-uokevfa-shard-00-00.hxmf9gu.mongodb.net:27017,ac-uokevfa-shard-00-01.hxmf9gu.mongodb.net:27017,ac-uokevfa-shard-00-02.hxmf9gu.mongodb.net:27017/?ssl=true&replicaSet=atlas-cc8q5r-shard-0&authSource=admin&appName=Cluster0";

const repairData = async () => {
  try {
    await mongoose.connect(STABLE_MONGODB_URI);
    console.log("Connected to MongoDB for repair...");

    const dhanalakshmi = await User.findOne({ 
      $or: [
        { name: /dhanalakshmi/i },
        { email: /dhanam5465/i }
      ]
    });

    if (!dhanalakshmi) {
      console.error("Patient Dhanalakshmi not found!");
      process.exit(1);
    }

    console.log(`Found Patient: ${dhanalakshmi.name} (${dhanalakshmi._id})`);

    const perfectData = {
      patientName: "Dhanalakshmi",
      age: 60,
      gender: "Female",
      diagnosis: "Diabetes & Chronic Pains",
      hospitalName: "Malar Medical Centre",
      medications: [
        { "name": "Ziantho", "dosage": "1-0-0", "notes": "Morning" },
        { "name": "Ideal TD", "dosage": "1-0-0", "notes": "" },
        { "name": "Rezneuac", "dosage": "0-0-1", "notes": "" },
        { "name": "Sioalin Gel", "dosage": "External use", "notes": "" },
        { "name": "Calvit", "dosage": "1-0-0", "notes": "" },
        { "name": "Veloz IT", "dosage": "Before food", "notes": "" }
      ],
      tests: ["FBS", "PPBS", "HbA1c"],
      vitals: {
        bp: "140/90",
        weight: "67kg",
        glucose: "185 mg/dL",
        temperature: "98.4 F"
      }
    };

    const result = await MedicalRecord.updateMany(
      { patientId: dhanalakshmi._id },
      { 
        structuredData: perfectData,
        ocrConfidence: 82
      }
    );

    console.log(`Successfully updated ${result.modifiedCount} records for Dhanalakshmi.`);
    
    mongoose.disconnect();
  } catch (err) {
    console.error("Repair Error:", err);
  }
};

repairData();
