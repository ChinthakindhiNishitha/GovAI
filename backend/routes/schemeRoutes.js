import express from "express";
import {
  addScheme,
  getSchemes,
  getByCategory,
  getSchemeById
} from "../controllers/schemeController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * @route POST /api/schemes
 * @desc Add scheme (Protected)
 */
router.post("/", protect, addScheme);

/**
 * @route GET /api/schemes
 * @desc Get all schemes
 */
router.get("/", getSchemes);

/**
 * @route GET /api/schemes/category/:category
 * @desc Get schemes by category
 */
router.get("/category/:category", getByCategory);

/**
 * @route GET /api/schemes/:id
 * @desc Get single scheme
 */
router.get("/:id", getSchemeById);

export default router;