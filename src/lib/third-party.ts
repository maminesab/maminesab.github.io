// The only addresses outside this site that a page may contact. The CSP is built from them.

/** Cloudflare Web Analytics: the script, and where it sends page views. */
export const analyticsScript = "https://static.cloudflareinsights.com/beacon.min.js";
export const analyticsEndpoint = "https://cloudflareinsights.com/cdn-cgi/rum";

/** Tally: the feedback form, which loads only on request. */
export const formOrigin = "https://tally.so";
export const formBase = `${formOrigin}/embed/`;

/**
 * Site token of Cloudflare Web Analytics, or undefined when it is not set. Visitors can see it in the page:
 * it only allows sending page views. Without it, a build has no analytics.
 */
export function analyticsToken(value = process.env.CLOUDFLARE_ANALYTICS_TOKEN): string | undefined {
  const token = value?.trim();
  if (!token) return undefined;
  if (!/^[0-9a-f]{32}$/.test(token)) throw new Error("CLOUDFLARE_ANALYTICS_TOKEN must be the 32-character site token, not the whole snippet.");
  return token;
}
