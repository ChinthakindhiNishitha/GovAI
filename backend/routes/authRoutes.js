import express from "express";
import { sendOTP, verifyOTP } from "../controllers/authController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();
router.get("/profile", protect, (req, res) => {
  res.json({
    message: "Protected data accessed",
    user: req.user
  });
});
router.post("/send-otp", sendOTP);
router.post("/verify-otp", verifyOTP);

export default router;