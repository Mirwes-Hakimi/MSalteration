// The zip codes currently covered by pickup & delivery service, spanning
// Pleasant Hill, Walnut Creek, Martinez, Concord, Alamo, Danville, San
// Ramon, Dublin, and Pleasanton in the Contra Costa / Tri-Valley area.
// Swap or extend this list as the coverage area grows.
export const SERVICE_AREA_ZIPS = [
  "94523",
  "94595",
  "94596",
  "94597",
  "94553",
  "94518",
  "94520",
  "94521",
  "94507",
  "94506",
  "94526",
  "94582",
  "94583",
  "94568",
  "94566",
  "94588",
] as const;

export function isZipInServiceArea(zip: string): boolean {
  return (SERVICE_AREA_ZIPS as readonly string[]).includes(zip.trim());
}
