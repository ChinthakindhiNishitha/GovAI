export const extractKeywords = (text) => {
  const words = text.toLowerCase().split(" ");

  const importantWords = [
    "farmer",
    "student",
    "education",
    "loan",
    "women",
    "business",
    "health",
    "employment",
    "training",
    "financial"
  ];

  return words.filter(word => importantWords.includes(word));
};