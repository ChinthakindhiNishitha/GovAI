import Scheme from "../models/Scheme.js";
import { extractKeywords } from "../utils/nlp.js";

/**
 * Chatbot Query Handler (Improved AI-like)
 */
export const chatbotQuery = async (req, res) => {
  try {
    const { query } = req.body;

    // 🔹 Empty query check
    if (!query || query.trim() === "") {
      return res.json({
        response: "⚠️ Please enter a query."
      });
    }

    const lowerQuery = query.toLowerCase();

    // 🔹 Greeting handling
    if (lowerQuery.includes("hello") || lowerQuery.includes("hi")) {
      return res.json({
        response:
          "👋 Hello! I can help you find government schemes.\nTry queries like:\n- farmer schemes\n- student scholarships\n- women loans"
      });
    }

    // 🔹 Extract keywords
    const keywords = extractKeywords(query);

    // 🔹 Fetch schemes (optimized search)
    const schemes = await Scheme.find({
      $or: [
        { tags: { $in: keywords } },
        { category: { $in: keywords } },
        { name: { $regex: keywords.join("|"), $options: "i" } }
      ]
    })
      .limit(5)
      .select("name eligibility benefits");

    let response;

    // 🔹 Format response nicely
    if (schemes.length > 0) {
      response = "✅ Here are some relevant schemes for you:\n\n";

      schemes.forEach((s, index) => {
        response += `${index + 1}. ${s.name}\n`;
        response += `👉 Eligibility: ${s.eligibility || "Not specified"}\n`;
        response += `👉 Benefits: ${s.benefits || "Not specified"}\n\n`;
      });
    } else {
      response =
        "❌ No relevant schemes found.\nTry keywords like: farmer, student, women, business.";
    }

    res.json({ response });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};