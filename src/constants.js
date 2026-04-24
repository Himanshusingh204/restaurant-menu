/**
 * constants.js
 * Shared constants used across pages and components.
 */

/** All available menu categories, ordered for display */
export const categories = [
  "all",
  "fast-food",
  "snacks",
  "main-course",
  "chinese",
  "south-indian",
  "desserts",
  "drinks",
];

/** Emoji icon for each category — used in tabs and filters */
export const catEmoji = {
  "all":          "🍽️",
  "fast-food":    "🍔",
  "snacks":       "🥙",
  "main-course":  "🍛",
  "chinese":      "🥢",
  "south-indian": "🥞",
  "desserts":     "🍮",
  "drinks":       "🥤",
};

/** Restaurant contact information (single source of truth) */
export const RESTAURANT_INFO = {
  phone:    "+91 1234567890",
  tel:      "tel:+911234567890",
  address:  "Sardarpura, Jodhpur, Rajasthan",
  mapsUrl:  "https://maps.google.com/?q=Sardarpura,+Jodhpur,+Rajasthan,+India",
  hours:    "Daily · 10:00 AM – 11:00 PM",
};
