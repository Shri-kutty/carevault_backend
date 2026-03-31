import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './src/models/User';
import dotenv from 'dotenv';
dotenv.config();

const doctorsData = [
  { name: "Dr. Arjun Mehta", department: "Cardiology", email: "arjun@carevault.com" },
  { name: "Dr. Priya Sharma", department: "Dermatology", email: "priya@carevault.com" },
  { name: "Dr. Rahul Iyer", department: "Orthopedics", email: "rahul@carevault.com" },
  { name: "Dr. Sneha Reddy", department: "Gynecology", email: "sneha@carevault.com" },
  { name: "Dr. Karthik Narayanan", department: "Neurology", email: "karthik@carevault.com" },
  { name: "Dr. Ananya Gupta", department: "Pediatrics", email: "ananya@carevault.com" },
  { name: "Dr. Vikram Singh", department: "General Medicine", email: "vikram@carevault.com" },
  { name: "Dr. Meera Nair", department: "Endocrinology", email: "meera@carevault.com" },
  { name: "Dr. Rohit Verma", department: "Gastroenterology", email: "rohit@carevault.com" },
  { name: "Dr. Kavya Menon", department: "Ophthalmology", email: "kavya@carevault.com" },
  { name: "Dr. D. Jayanthi", department: "Endocrinology", email: "jayanthi@carevault.com" }
];

const STABLE_MONGODB_URI = "mongodb://care_vault_admin:carevault12345@ac-uokevfa-shard-00-00.hxmf9gu.mongodb.net:27017,ac-uokevfa-shard-00-01.hxmf9gu.mongodb.net:27017,ac-uokevfa-shard-00-02.hxmf9gu.mongodb.net:27017/?ssl=true&replicaSet=atlas-cc8q5r-shard-0&authSource=admin&appName=Cluster0";

const seedDatabase = async () => {
  try {
    const connUri = process.env.MONGODB_URI?.includes('mongodb+srv') ? STABLE_MONGODB_URI : process.env.MONGODB_URI;
    await mongoose.connect(connUri as string);
    console.log("Connected to MongoDB for seeding...");

    const salt = await bcrypt.genSalt(10);

    // 1. Seed Admin
    const existingAdmin = await User.findOne({ email: 'admin@carevault.com' });
    if (!existingAdmin) {
      const adminPassword = await bcrypt.hash('admin123', salt);
      const admin = new User({
        name: "CareVault Admin",
        username: "admin",
        email: "admin@carevault.com",
        password: adminPassword,
        role: "admin",
        accountStatus: "approved",
      });
      await admin.save();
      console.log("✅ Admin seeded");
    }

    // 2. Seed Doctors
    for (const doc of doctorsData) {
      const existingDoc = await User.findOne({ email: doc.email });
      if (!existingDoc) {
        const firstName = doc.name.split(' ')[1].toLowerCase(); // e.g., Arjun -> arjun
        const doctorPassword = await bcrypt.hash(firstName + "123", salt);
        
        const newDoctor = new User({
          name: doc.name,
          username: doc.email.split('@')[0],
          email: doc.email,
          password: doctorPassword,
          role: "doctor",
          specialization: doc.department,
          hospitalName: "CareVault Central",
          accountStatus: "approved",
          licenseNumber: `LIC-${Math.floor(Math.random() * 100000)}`
        });
        
        await newDoctor.save();
        console.log(`✅ Seeded: ${doc.name} (${doc.department})`);
      }
    }

    console.log("--- Seeding Complete ---");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding Error:", err);
    process.exit(1);
  }
};

seedDatabase();
