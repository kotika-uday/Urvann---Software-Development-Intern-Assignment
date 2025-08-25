// scripts/seed.ts
import mongoose from "mongoose";
import dotenv from "dotenv";
import Plant from "./models/Plant.js";
import User from "./models/User.js";
import { mockPlants } from "./mockPlants.js";

dotenv.config();

async function seed() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is not defined in environment variables.");
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log("🔗 Connected to MongoDB");

    // Clear old data
    await Plant.deleteMany({});
    await User.deleteMany({});
    console.log("🧹 Cleared old data");
    
    // Insert mock plants
    await Plant.insertMany(mockPlants);
    console.log(`🌱 Inserted ${mockPlants.length} plants`);

    // Insert mock admin user
    await User.create({
      username: "admin",
      password: "admin123", // base64 mock, replace with real hash
      role: "admin",
    });
    console.log("👤 Admin user created");

    console.log("✅ Database seeded successfully");
  } catch (err) {
    console.error("❌ Seeding failed:", err);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 Disconnected from MongoDB");
    process.exit(0);
  }
}

seed();