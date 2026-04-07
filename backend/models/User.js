import mongoose from "mongoose";

/**
 * User Schema
 */
const userSchema = new mongoose.Schema({
  phone: {
    type: String,
    required: true,
    unique: true
  },
  language: {
    type: String,
    default: "en"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("User", userSchema);