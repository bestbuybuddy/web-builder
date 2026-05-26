export type PropertyType = "bed-space" | "partition" | "full-room";
export type TenantType = "male" | "female" | "couple" | "family" | "any";

export interface Listing {
  id: string;
  title: string;
  type: PropertyType;
  tenantType: TenantType;
  area: string;
  price: number;
  priceUnit: string;
  images: string[];
  amenities: string[];
  verified: boolean;
  verifiedDate: string;
  rating: number;
  reviews: number;
  ownerName: string;
  ownerResponse: string;
  badge?: string;
}

export const listings: Listing[] = [
  {
    id: "1",
    title: "Furnished Bed Space — Princess Tower",
    type: "bed-space",
    tenantType: "male",
    area: "Dubai Marina",
    price: 850,
    priceUnit: "month",
    images: ["/listings/listing1.jpg"],
    amenities: ["WiFi", "AC", "Furnished", "Shared Kitchen", "Gym"],
    verified: true,
    verifiedDate: "May 2026",
    rating: 4.8,
    reviews: 34,
    ownerName: "Ahmed K.",
    ownerResponse: "< 1 hr",
    badge: "Popular",
  },
  {
    id: "2",
    title: "Private Partition Room — Couples Welcome",
    type: "partition",
    tenantType: "couple",
    area: "JBR",
    price: 1800,
    priceUnit: "month",
    images: ["/listings/listing2.jpg"],
    amenities: ["WiFi", "AC", "Furnished", "Private Bathroom", "Balcony"],
    verified: true,
    verifiedDate: "May 2026",
    rating: 4.9,
    reviews: 21,
    ownerName: "Sara M.",
    ownerResponse: "< 30 min",
    badge: "New",
  },
  {
    id: "3",
    title: "Spacious Bed Space — Female Only",
    type: "bed-space",
    tenantType: "female",
    area: "Dubai Marina",
    price: 700,
    priceUnit: "month",
    images: ["/listings/listing3.jpg"],
    amenities: ["WiFi", "AC", "Furnished", "Shared Kitchen"],
    verified: true,
    verifiedDate: "Apr 2026",
    rating: 4.7,
    reviews: 18,
    ownerName: "Fatima A.",
    ownerResponse: "< 2 hrs",
  },
  {
    id: "4",
    title: "Full Studio Room — Bachelors",
    type: "full-room",
    tenantType: "male",
    area: "JLT",
    price: 2800,
    priceUnit: "month",
    images: ["/listings/listing4.jpg"],
    amenities: ["WiFi", "AC", "Furnished", "Private Bathroom", "Kitchen", "Parking"],
    verified: true,
    verifiedDate: "May 2026",
    rating: 4.6,
    reviews: 42,
    ownerName: "Raj P.",
    ownerResponse: "< 1 hr",
    badge: "Best Value",
  },
  {
    id: "5",
    title: "Premium Partition — Couples / Family",
    type: "partition",
    tenantType: "family",
    area: "Dubai Marina",
    price: 2200,
    priceUnit: "month",
    images: ["/listings/listing5.jpg"],
    amenities: ["WiFi", "AC", "Furnished", "Private Bathroom", "Washing Machine"],
    verified: true,
    verifiedDate: "May 2026",
    rating: 4.9,
    reviews: 15,
    ownerName: "Mohammed R.",
    ownerResponse: "< 45 min",
    badge: "Premium",
  },
  {
    id: "6",
    title: "Affordable Bed Space — Mixed Building",
    type: "bed-space",
    tenantType: "any",
    area: "JLT",
    price: 600,
    priceUnit: "month",
    images: ["/listings/listing6.jpg"],
    amenities: ["WiFi", "AC", "Shared Kitchen", "Laundry"],
    verified: true,
    verifiedDate: "Apr 2026",
    rating: 4.5,
    reviews: 28,
    ownerName: "David L.",
    ownerResponse: "< 3 hrs",
  },
];

export const stats = [
  { value: "5,200+", label: "Active Listings" },
  { value: "48,000+", label: "Happy Renters" },
  { value: "AED 0", label: "Broker Fees" },
  { value: "< 1 hr", label: "Avg. Response Time" },
];

export const areas = [
  { name: "Dubai Marina", count: 1840, icon: "🌊" },
  { name: "JBR", count: 620, icon: "🏖️" },
  { name: "JLT", count: 980, icon: "🏙️" },
  { name: "Downtown Dubai", count: 540, icon: "🌆" },
  { name: "Business Bay", count: 720, icon: "💼" },
  { name: "Deira", count: 410, icon: "🕌" },
];

export const testimonials = [
  {
    name: "Arjun Mehta",
    role: "Software Engineer, India",
    area: "Dubai Marina",
    text: "Found a verified bed space in 2 days. The WhatsApp contact made it so easy — no agents, no commission. The owner was super responsive!",
    rating: 5,
    avatar: "AM",
    color: "#0057FF",
  },
  {
    name: "Maria Santos",
    role: "Nurse, Philippines",
    area: "JBR",
    text: "As a female expat, the female-only filter was a game changer. I felt safe and the listing was exactly as described. Moved in within a week!",
    rating: 5,
    avatar: "MS",
    color: "#8B5CF6",
  },
  {
    name: "Tariq & Layla",
    role: "Couple, Pakistan",
    area: "JLT",
    text: "We were worried about finding couple-friendly accommodation. DubaiNest had the couple filter and we found a beautiful partition room immediately.",
    rating: 5,
    avatar: "TL",
    color: "#059669",
  },
];
