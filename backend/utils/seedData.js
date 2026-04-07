import mongoose from "mongoose";
import dotenv from "dotenv";
import fs from "fs";

import connectDB from "../config/db.js";
import Scheme from "../models/Scheme.js";

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    // Read JSON file
    const data = JSON.parse(
      fs.readFileSync("./data/schemes.json", "utf-8")
    );

    await Scheme.deleteMany();

    await Scheme.insertMany(data);

    console.log("Data Inserted ✅");
    process.exit();

  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();