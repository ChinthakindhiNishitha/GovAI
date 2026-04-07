import OTP from "../models/OTP.js";
import User from "../models/User.js";
import { generateOTP } from "../utils/otpService.js";
import jwt from "jsonwebtoken";

/**
 * Send OTP
 */
export const sendOTP = async (req, res) => {
  try {
    const { phone } = req.body;

    if (!phone) {
      return res.status(400).json({ error: "Phone required" });
    }

    const otp = generateOTP();

    await OTP.create({
      phone,
      code: otp,
      expiresAt: Date.now() + 5 * 60 * 1000
    });

    console.log("OTP:", otp); // Later replace with SMS

    res.json({ message: "OTP sent successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Verify OTP
 */
export const verifyOTP = async (req, res) => {
  try {
    const { phone, code } = req.body;

    const record = await OTP.findOne({ phone, code });

    if (!record) {
      return res.status(400).json({ error: "Invalid OTP" });
    }

    if (record.expiresAt < Date.now()) {
      return res.status(400).json({ error: "OTP expired" });
    }

    let user = await User.findOne({ phone });

    if (!user) {
      user = await User.create({ phone });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      message: "Login successful",
      token,
      user
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};