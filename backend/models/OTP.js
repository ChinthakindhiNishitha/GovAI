import mongoose from "mongoose";

/**
 * OTP Schema
 */
const otpSchema = new mongoose.Schema({
  phone: {
    type: String,
    required: true
  },
  code: {
    type: String,
    required: true
  },
  expiresAt: {
    type: Date,
    required: true
  }
});

export default mongoose.model("OTP", otpSchema);