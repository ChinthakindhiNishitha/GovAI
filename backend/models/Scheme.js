import mongoose from "mongoose";

/**
 * Government Scheme Schema
 */
const schemeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: String,
  benefits: String,
  eligibility: String,
  steps: [String],
  documents: [String],
  category: String,
  tags: [String],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Scheme", schemeSchema);