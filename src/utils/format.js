// Utility functions used across components

/** Format a number as Indian Rupees: Rs.1,50,000 */
export function inr(n) {
  return "Rs." + Number(n || 0).toLocaleString("en-IN")
}

/** Capitalise first letter of each word */
export function titleCase(str) {
  return str.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase())
}
