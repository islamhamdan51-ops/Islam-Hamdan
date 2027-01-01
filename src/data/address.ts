const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** The address search engines should know. On Vercel it follows the production domain. */
export const site = (process.env.SITE_URL || (vercel && `https://${vercel}`) || "https://islam-hamdan.vercel.app").replace(/\/$/, "");
