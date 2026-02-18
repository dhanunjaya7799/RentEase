const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const userSchema = require("./schemas/userModel");

const createAdminAccount = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_DB, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Connected to MongoDB");

    // Check if admin already exists
    const existingAdmin = await userSchema.findOne({ email: "admin@rentease.com" });
    if (existingAdmin) {
      console.log("Admin account already exists!");
      process.exit(0);
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("admin123", salt);

    // Create admin user
    const adminUser = new userSchema({
      name: "Admin",
      email: "admin@rentease.com",
      password: hashedPassword,
      type: "Admin",
    });

    await adminUser.save();
    console.log("✅ Admin account created successfully!");
    console.log("📧 Email: admin@rentease.com");
    console.log("🔑 Password: admin123");
    console.log("\n⚠️  Please change the password after first login!");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error creating admin account:", error.message);
    process.exit(1);
  }
};

createAdminAccount();
