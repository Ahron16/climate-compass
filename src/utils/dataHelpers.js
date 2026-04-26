export const getOutfitSuggestion = (temp) => {
  if (temp > 25) return { top: "T-shirt", bottom: "Shorts", extra: "Sunglasses" };
  if (temp >= 15 && temp <= 25) return { top: "Light Sweater", bottom: "Jeans", extra: "Sneakers" };
  return { top: "Heavy Jacket", bottom: "Warm Pants", extra: "Scarf & Gloves" };
};

export const getPollenLevel = (aqi) => {
  const levels = ["Very Low", "Low", "Moderate", "High", "Very High"];
  return levels[aqi - 1] || "Moderate";
};