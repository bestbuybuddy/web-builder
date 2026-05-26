"use client";

import { useState } from "react";
import { Shield, Star, Wifi, Wind, UtensilsCrossed, Phone, MessageCircle } from "lucide-react";
import { listings, type Listing } from "@/lib/data";

const FILTERS = ["All", "Bed Space", "Partition", "Full Room"];
const TENANTS = ["All", "Male", "Female", "Couple", "Family"];

const amenityIcons: Record<string, React.ReactNode> = {
  WiFi: <Wifi className="w-3.5 h-3.5" />,
  AC: <Wind className="w-3.5 h-3.5" />,
  "Shared Kitchen": <UtensilsCrossed className="w-3.5 h-3.5" />,
  "Private Bathroom": <span className="text-xs">🚿</span>,
  Furnished: <span className="text-xs">🛋️</span>,
  Gym: <span className="text-xs">💪</span>,
  Balcony: <span className="text-xs">🌅</span>,
  Parking: <span className="text-xs">🅿️</span>,
  Laundry: <span className="text-xs">🧺</span>,
  Kitchen: <UtensilsCrossed className="w-3.5 h-3.5" />,
  "Washing Machine": <span className="text-xs">🫧</span>,
};

const tenantBadge: Record<string, { label: string; color: string }> = {
  male: { label: "♂ Male Only", color: "bg-blue-100 text-blue-700" },
  female: { label: "♀ Female Only", color: "bg-pink-100 text-pink-700" },
  couple: { label: "👫 Couples", color: "bg-purple-100 text-purple-700" },
  family: { label: "👨‍👩‍👧 Family", color: "bg-green-100 text-green-700" },
  any: { label: "✓ Any", color: "bg-gray-100 text-gray-700" },
};

const typeColors: Record<string, string> = {
  "bed-space": "bg-blue-50 text-blue-700",
  partition: "bg-indigo-50 text-indigo-700",
  "full-room": "bg-purple-50 text-purple-700",
};

const typeLabels: Record<string, string> = {
  "bed-space": "Bed Space",
  partition: "Partition",
  "full-room": "Full Room",
};

const cardColors = [
  "from-blue-700 to-blue-900",
  "from-indigo-700 to-purple-900",
  "from-purple-700 to-pink-900",
  "from-teal-700 to-blue-900",
  "from-violet-700 to-indigo-900",
  "from-sky-700 to-blue-900",
];

const buildingPatterns = [
  // Abstract city window grid SVG per card for visual richness
  "M0,80 L20,80 L20,60 L40,60 L40,80 L60,80 L60,40 L80,40 L80,80 L100,80 L100,20 L120,20 L120,80 L140,80 L140,50 L160,50 L160,80 L180,80 L180,30 L200,30 L200,80",
  "M0,70 L30,70 L30,50 L50,50 L50,70 L70,70 L70,30 L90,30 L90,70 L110,70 L110,15 L130,15 L130,70 L150,70 L150,45 L170,45 L170,70 L200,70",
  "M0,80 L25,80 L25,55 L45,55 L45,80 L65,80 L65,35 L85,35 L85,80 L105,80 L105,10 L125,10 L125,80 L145,80 L145,40 L165,40 L165,80 L200,80",
  "M0,75 L20,75 L20,50 L40,50 L40,75 L65,75 L65,25 L90,25 L90,75 L110,75 L110,45 L135,45 L135,75 L160,75 L160,20 L180,20 L180,75 L200,75",
  "M0,80 L30,80 L30,45 L55,45 L55,80 L75,80 L75,20 L100,20 L100,80 L125,80 L125,35 L150,35 L150,80 L170,80 L170,55 L190,55 L190,80 L200,80",
  "M0,70 L25,70 L25,40 L50,40 L50,70 L70,70 L70,55 L90,55 L90,70 L115,70 L115,10 L140,10 L140,70 L160,70 L160,30 L180,30 L180,70 L200,70",
];

const areaEmojis: Record<string, string> = {
  "Dubai Marina": "🌊",
  JBR: "🏖️",
  JLT: "🏙️",
  "Downtown Dubai": "🌆",
};

function ListingCard({ listing, index }: { listing: Listing; index: number }) {
  const tb = tenantBadge[listing.tenantType];
  const badgeMap: Record<string, string> = {
    Popular: "bg-orange-500",
    New: "bg-green-500",
    Premium: "bg-yellow-500",
    "Best Value": "bg-blue-500",
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm card-hover group">
      {/* Image placeholder with skyline */}
      <div className={`relative h-48 bg-gradient-to-br ${cardColors[index % cardColors.length]} overflow-hidden`}>
        {/* Simulated window lights */}
        <div className="absolute inset-0 flex items-end justify-center opacity-20">
          <svg viewBox="0 0 200 80" className="w-full" preserveAspectRatio="none">
            <path d={buildingPatterns[index % buildingPatterns.length]} fill="none" stroke="white" strokeWidth="2" />
          </svg>
        </div>
        {/* Window grid dots */}
        <div className="absolute inset-0 grid grid-cols-8 gap-1 p-4 opacity-25">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className={`rounded-sm ${i % 3 === 0 ? "bg-yellow-300" : "bg-white"} h-3`} />
          ))}
        </div>
        {/* Area label overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent h-16" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/10 text-7xl font-black select-none">
          {listing.area[0]}
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className={`${typeColors[listing.type]} text-xs font-semibold px-2.5 py-1 rounded-full`}>
            {typeLabels[listing.type]}
          </span>
          {listing.badge && (
            <span className={`${badgeMap[listing.badge] ?? "bg-gray-500"} text-white text-xs font-semibold px-2.5 py-1 rounded-full`}>
              {listing.badge}
            </span>
          )}
        </div>

        {listing.verified && (
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur rounded-full px-2 py-1 flex items-center gap-1">
            <Shield className="w-3 h-3 text-[#0057FF]" />
            <span className="text-xs font-semibold text-[#0057FF]">Verified</span>
          </div>
        )}

        {/* Area badge */}
        <div className="absolute bottom-3 left-3 glass rounded-full px-3 py-1">
          <span className="text-white text-xs font-medium">
            {areaEmojis[listing.area] ?? "📍"} {listing.area}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Tenant + rating row */}
        <div className="flex items-center justify-between mb-2">
          <span className={`${tb.color} text-xs font-medium px-2 py-0.5 rounded-full`}>{tb.label}</span>
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-[#FFD700] text-[#FFD700]" />
            <span className="text-xs font-semibold text-[#1A1A2E]">{listing.rating}</span>
            <span className="text-xs text-[#64748B]">({listing.reviews})</span>
          </div>
        </div>

        <h3 className="font-bold text-[#1A1A2E] text-sm mb-1 leading-snug group-hover:text-[#0057FF] transition-colors">
          {listing.title}
        </h3>

        {/* Price */}
        <div className="flex items-baseline gap-1 mb-3">
          <span className="text-2xl font-bold text-[#0057FF]">AED {listing.price.toLocaleString()}</span>
          <span className="text-xs text-[#64748B]">/{listing.priceUnit}</span>
        </div>

        {/* Amenity icons */}
        <div className="flex flex-wrap gap-2 mb-4">
          {listing.amenities.slice(0, 4).map((a) => (
            <span key={a} className="flex items-center gap-1 bg-gray-50 text-gray-600 text-xs px-2 py-1 rounded-lg">
              {amenityIcons[a] ?? null}
              {a}
            </span>
          ))}
        </div>

        {/* Owner + contacts */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div>
            <p className="text-xs font-medium text-[#1A1A2E]">{listing.ownerName}</p>
            <p className="text-xs text-[#64748B]">Responds {listing.ownerResponse}</p>
          </div>
          <div className="flex gap-2">
            <button className="w-9 h-9 rounded-xl bg-green-50 text-green-600 flex items-center justify-center hover:bg-green-500 hover:text-white transition-colors">
              <MessageCircle className="w-4 h-4" />
            </button>
            <button className="w-9 h-9 rounded-xl bg-blue-50 text-[#0057FF] flex items-center justify-center hover:bg-[#0057FF] hover:text-white transition-colors">
              <Phone className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FeaturedListings() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeTenant, setActiveTenant] = useState("All");

  const filtered = listings.filter((l) => {
    const typeMatch =
      activeFilter === "All" ||
      (activeFilter === "Bed Space" && l.type === "bed-space") ||
      (activeFilter === "Partition" && l.type === "partition") ||
      (activeFilter === "Full Room" && l.type === "full-room");
    const tenantMatch =
      activeTenant === "All" || l.tenantType === activeTenant.toLowerCase();
    return typeMatch && tenantMatch;
  });

  return (
    <section className="py-16 md:py-24 bg-[#F8FAFF]" id="listings">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="inline-block bg-blue-50 text-[#0057FF] text-sm font-semibold px-4 py-2 rounded-full mb-4">
              Featured Listings
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1A1A2E]">
              Verified Rooms in Dubai
            </h2>
          </div>
          <a href="#" className="text-[#0057FF] text-sm font-semibold hover:underline">
            View all 5,200+ listings →
          </a>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-6">
          <div className="flex gap-2 flex-wrap">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeFilter === f
                    ? "bg-[#0057FF] text-white shadow-sm"
                    : "bg-white text-[#64748B] border border-gray-200 hover:border-[#0057FF] hover:text-[#0057FF]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="w-px bg-gray-200 hidden md:block" />
          <div className="flex gap-2 flex-wrap">
            {TENANTS.map((t) => (
              <button
                key={t}
                onClick={() => setActiveTenant(t)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeTenant === t
                    ? "bg-[#1A1A2E] text-white shadow-sm"
                    : "bg-white text-[#64748B] border border-gray-200 hover:border-[#1A1A2E] hover:text-[#1A1A2E]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((listing, i) => (
              <ListingCard key={listing.id} listing={listing} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-[#64748B]">
            No listings match your filters. Try adjusting them.
          </div>
        )}

        {/* Load more */}
        <div className="text-center mt-12">
          <button className="btn-primary px-8 py-4 text-base inline-flex items-center gap-2">
            Load More Listings
          </button>
        </div>
      </div>
    </section>
  );
}
