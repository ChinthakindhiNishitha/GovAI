import Scheme from "../models/Scheme.js";

/**
 * @desc Add new scheme
 * @route POST /api/schemes
 * @access Protected
 */
export const addScheme = async (req, res) => {
  try {
    const scheme = await Scheme.create(req.body);
    res.status(201).json(scheme);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * @desc Get all schemes (with pagination)
 * @route GET /api/schemes
 * @access Public
 */
export const getSchemes = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const page = parseInt(req.query.page) || 1;

    const schemes = await Scheme.find()
      .select("name category eligibility benefits") // ⚡ light data
      .limit(limit)
      .skip((page - 1) * limit);

    res.json(schemes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * @desc Get schemes by category
 * @route GET /api/schemes/category/:category
 * @access Public
 */
export const getByCategory = async (req, res) => {
  try {
    const category = req.params.category;

    const schemes = await Scheme.find({
      category: { $regex: category, $options: "i" } // 🔥 partial match
    });

    res.json(schemes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * @desc Get single scheme details
 * @route GET /api/schemes/:id
 * @access Public
 */
export const getSchemeById = async (req, res) => {
  try {
    const scheme = await Scheme.findById(req.params.id);

    if (!scheme) {
      return res.status(404).json({ error: "Scheme not found" });
    }

    res.json(scheme);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};