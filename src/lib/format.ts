export const formatDate = (date: Date) =>
  date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export const readingTime = (text = "") => `${Math.max(1, Math.round(text.split(/\s+/).length / 220))} min read`;
