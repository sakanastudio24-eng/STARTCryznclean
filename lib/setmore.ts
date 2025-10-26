/**
 * Setmore booking service URLs
 * These links are used for direct booking from cart and booking pages
 */
export const SETMORE_LINKS = {
  basic: process.env.NEXT_PUBLIC_SETMORE_BASIC_URL || "https://sakanastudio.setmore.com/services/e2176b79-16fe-46cc-80ef-30efeb5c4971",
  standard: process.env.NEXT_PUBLIC_SETMORE_STANDARD_URL || "https://sakanastudio.setmore.com/services/7d2156ac-26c7-418e-bc86-e817d1f2d673",
  premium: process.env.NEXT_PUBLIC_SETMORE_PREMIUM_URL || "https://sakanastudio.setmore.com/services/b5455118-af84-496e-a85f-3789ff644f84",
};

/**
 * Get the Setmore URL for a specific package tier
 */
export function getSetmoreUrl(packageTier: 'basic' | 'standard' | 'premium'): string {
  return SETMORE_LINKS[packageTier];
}

/**
 * Get all Setmore URLs as an object
 */
export function getAllSetmoreUrls() {
  return SETMORE_LINKS;
}
