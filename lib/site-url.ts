/**
 * Vercel sets VERCEL_PROJECT_PRODUCTION_URL during builds, and it follows a custom
 * domain if one is added later. Nothing to configure by hand.
 */
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = host ? `https://${host}` : "http://localhost:3000";
