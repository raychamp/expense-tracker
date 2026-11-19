// Fixed categorical order: a category's color comes from its position in the
// `categories` list, never from its rank, so colors stay put as totals change.
// These are the dark-surface steps of the palette (same hues, re-stepped for contrast on dark).
const PALETTE = ["#3987e5", "#d95926", "#199e70", "#c98500", "#d55181", "#0ca30c", "#9085e9", "#e66767"];
const FALLBACK_COLOR = "#6b768a";

export const colorFor = (category, categories) => {
  const index = categories.indexOf(category);
  return index >= 0 && index < PALETTE.length ? PALETTE[index] : FALLBACK_COLOR;
};
