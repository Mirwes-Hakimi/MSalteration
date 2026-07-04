import type { ServiceOption } from "./types";

// The four core service types offered, used by the home page cards and
// the first step of the booking flow.
export const SERVICES: ServiceOption[] = [
  {
    id: "alterations",
    name: "Alterations",
    description:
      "Precise fit adjustments for suits, dresses, and everyday wear.",
    startingPrice: "From $25",
  },
  {
    id: "hemming",
    name: "Hemming",
    description: "Pants, skirts, and dresses hemmed to the perfect length.",
    startingPrice: "From $18",
  },
  {
    id: "repairs",
    name: "Repairs",
    description: "Zippers, buttons, linings, and tears, restored like new.",
    startingPrice: "From $12",
  },
];

export interface PriceListItem {
  category: string;
  item: string;
  price: string;
}

// Full price list shown in a table on the /services page.
export const PRICE_LIST: PriceListItem[] = [
  { category: "Alterations", item: "Suit jacket, take in/out", price: "$45–$90" },
  { category: "Alterations", item: "Dress, take in/out", price: "$35–$80" },
  { category: "Alterations", item: "Waist adjustment (pants)", price: "$20–$35" },
  { category: "Hemming", item: "Pants hemming", price: "$18–$25" },
  { category: "Hemming", item: "Skirt or dress hemming", price: "$20–$35" },
  { category: "Hemming", item: "Jeans, original hem restore", price: "$22" },
  { category: "Repairs", item: "Zipper replacement", price: "$20–$35" },
  { category: "Repairs", item: "Button replacement (each)", price: "$5" },
  { category: "Repairs", item: "Lining repair", price: "$25–$50" },
  { category: "Repairs", item: "Tear or hole repair", price: "$12–$30" },
];

export interface FaqItem {
  question: string;
  answer: string;
}

// Questions are phrased the way people actually search (for example "how
// much does it cost" rather than "pricing"), since this same list powers
// both the visible accordion on /services and the FAQPage JSON-LD schema.
export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How much does it cost to hem pants?",
    answer:
      "Pants hemming typically costs $18 to $25 depending on the fabric and style. We'll confirm your exact price at pickup before any work begins.",
  },
  {
    question: "How long do alterations take?",
    answer:
      "Most alterations and repairs are completed within 3 to 5 business days from pickup.",
  },
  {
    question: "Do you offer same day alterations?",
    answer:
      "We don't currently offer same day service, but rush service (24 to 48 hours) is available for most alterations and repairs for an additional fee, confirmed when your garment is picked up.",
  },
  {
    question: "How do I pay?",
    answer:
      "Payment is collected on delivery, by cash or card. You'll never be charged before your finished garment is in hand.",
  },
  {
    question: "What if I'm not home for pickup or delivery?",
    answer:
      "Choose any 2-hour window that works for you when booking. If plans change, contact us and we'll happily reschedule at no charge.",
  },
  {
    question: "Is my zip code covered?",
    answer:
      "We currently serve zip codes across Pleasant Hill, Walnut Creek, Martinez, Concord, Alamo, Danville, San Ramon, Dublin, and Pleasanton. Enter your zip code during booking and we'll let you know right away if you're in our service area.",
  },
];

export interface Testimonial {
  name: string;
  location: string;
  quote: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Maria Chen",
    location: "Nob Hill",
    quote:
      "They picked up my wedding dress for alterations and delivered it back perfectly fitted, two days early. I didn't have to leave the house once.",
  },
  {
    name: "David Okafor",
    location: "Mission District",
    quote:
      "Had three suits taken in for a new job. The pickup and delivery service alone is worth it, but the tailoring quality sealed the deal.",
  },
  {
    name: "Priya Nair",
    location: "Pacific Heights",
    quote:
      "Fast, friendly, and my go-to for hemming and repairs now. Scheduling a pickup takes less than two minutes.",
  },
];
