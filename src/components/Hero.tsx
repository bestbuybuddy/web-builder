"use client";

import { useState } from "react";
import { Search, MapPin, Users, Home, Shield, Star, ChevronDown } from "lucide-react";

const AREAS = ["Dubai Marina", "JBR", "JLT", "Downtown Dubai", "Business Bay", "Deira"];
const TYPES = ["Bed Space", "Partition Room", "Full Room"];
const TENANTS = ["Any", "Male", "Female", "Couple", "Family"];

export default function Hero() {
  const [area, setArea] = useState("");
  const [type, setType] = useState("");
  const [tenant, setTenant] = useState("");

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden gradient-hero">
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, #0057FF 0%, transparent 70%)" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl"
          style={{ background: "radial-gradient(circle, #FFD700 0%, transparent 70%)" }}
        />
        <div
          className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full opacity-10 blur-3xl"
          style={{
            background: "radial-gradient(circle, #00A3FF 0%, transparent 70%)",
            transform: "translate(-50%, -50%)",
          }}
        />
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,87,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,87,255,0.5) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      {/* Dubai skyline silhouette */}
      <div className="absolute bottom-0 left-0 right-0 h-48 opacity-15 pointer-events-none overflow-hidden">
        <svg viewBox="0 0 1440 200" className="w-full h-full" preserveAspectRatio="none">
          <path
            d="M0,200 L0,160 L40,160 L40,100 L60,100 L60,80 L80,80 L80,60 L100,60 L100,40 L120,40 L120,60 L140,60 L140,80 L160,80 L160,100 L180,100 L200,100 L200,120 L220,120 L220,80 L240,80 L240,60 L260,60 L260,40 L280,40 L280,20 L300,20 L300,40 L320,40 L320,60 L340,60 L340,80 L360,80 L360,100 L380,100 L380,120 L400,120 L400,100 L420,100 L420,80 L440,80 L440,60 L460,60 L460,40 L480,40 L480,60 L500,60 L500,80 L520,80 L520,100 L540,100 L540,120 L560,120 L560,100 L580,100 L580,60 L600,60 L600,30 L620,30 L620,10 L640,10 L640,30 L660,30 L660,60 L680,60 L680,100 L700,100 L700,120 L720,120 L720,100 L740,100 L740,80 L760,80 L760,60 L780,60 L780,40 L800,40 L800,60 L820,60 L820,80 L840,80 L840,100 L860,100 L860,120 L880,120 L880,100 L900,100 L900,80 L920,80 L920,60 L940,60 L940,40 L960,40 L960,20 L980,20 L980,40 L1000,40 L1000,60 L1020,60 L1020,80 L1040,80 L1040,100 L1060,100 L1060,120 L1080,120 L1080,100 L1100,100 L1100,80 L1120,80 L1120,60 L1140,60 L1140,80 L1160,80 L1160,100 L1180,100 L1200,100 L1200,120 L1220,120 L1220,100 L1240,100 L1240,80 L1260,80 L1260,60 L1280,60 L1280,80 L1300,80 L1300,100 L1320,100 L1320,120 L1340,120 L1340,140 L1360,140 L1360,160 L1400,160 L1440,160 L1440,200 Z"
            fill="white"
          />
        </svg>
      </div>

      {/* Floating badges */}
      <div className="absolute top-24 right-4 md:right-8 flex flex-col gap-3 hidden md:flex">
        <div className="glass rounded-2xl px-4 py-3 flex items-center gap-2 float-animation">
          <div className="w-2 h-2 rounded-full bg-green-400" style={{ boxShadow: "0 0 6px #4ade80" }} />
          <span className="text-white text-sm font-medium">5,200+ Live Listings</span>
        </div>
        <div className="glass rounded-2xl px-4 py-3 flex items-center gap-2 float-animation" style={{ animationDelay: "1.5s" }}>
          <span className="text-[#FFD700] font-bold text-sm">AED 500</span>
          <span className="text-white/60 text-xs">/ month from</span>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-8 text-center pt-24 pb-16">
        {/* Trust pill */}
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8">
          <Shield className="w-4 h-4 text-[#FFD700]" />
          <span className="text-white/90 text-sm font-medium">Verified Listings · No Broker Fees · Direct Owners</span>
        </div>

        {/* Headline */}
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
          Find Your Perfect Room<br />
          <span
            className="text-transparent bg-clip-text"
            style={{ backgroundImage: "linear-gradient(135deg, #FFD700, #FFA500)" }}
          >
            in Dubai Marina
          </span>
        </h1>

        <p className="text-white/70 text-base md:text-lg max-w-2xl mx-auto mb-12">
          Bed spaces, partition rooms & full rooms for bachelors, couples & expats.
          Direct from owners — zero commission, flexible monthly terms.
        </p>

        {/* Search Card */}
        <div className="glass rounded-2xl p-4 md:p-6 max-w-4xl mx-auto shadow-2xl glow-blue">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            {/* Area */}
            <div className="relative">
              <label className="block text-white/60 text-xs font-medium mb-1 text-left">Location</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0057FF]" />
                <select
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full bg-white/15 border border-white/30 rounded-xl pl-10 pr-8 py-3 text-white text-sm appearance-none focus:outline-none focus:border-[#FFD700] focus:bg-white/20 transition-all"
                >
                  <option value="" className="bg-[#0D1B3E]">All Areas</option>
                  {AREAS.map((a) => (
                    <option key={a} value={a} className="bg-[#0D1B3E]">{a}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50 pointer-events-none" />
              </div>
            </div>

            {/* Room type */}
            <div className="relative">
              <label className="block text-white/60 text-xs font-medium mb-1 text-left">Room Type</label>
              <div className="relative">
                <Home className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0057FF]" />
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full bg-white/15 border border-white/30 rounded-xl pl-10 pr-8 py-3 text-white text-sm appearance-none focus:outline-none focus:border-[#FFD700] focus:bg-white/20 transition-all"
                >
                  <option value="" className="bg-[#0D1B3E]">All Types</option>
                  {TYPES.map((t) => (
                    <option key={t} value={t} className="bg-[#0D1B3E]">{t}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50 pointer-events-none" />
              </div>
            </div>

            {/* Tenant type */}
            <div className="relative">
              <label className="block text-white/60 text-xs font-medium mb-1 text-left">Suitable For</label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0057FF]" />
                <select
                  value={tenant}
                  onChange={(e) => setTenant(e.target.value)}
                  className="w-full bg-white/15 border border-white/30 rounded-xl pl-10 pr-8 py-3 text-white text-sm appearance-none focus:outline-none focus:border-[#FFD700] focus:bg-white/20 transition-all"
                >
                  {TENANTS.map((t) => (
                    <option key={t} value={t} className="bg-[#0D1B3E]">{t}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50 pointer-events-none" />
              </div>
            </div>
          </div>

          <button className="btn-gold w-full py-4 flex items-center justify-center gap-2 text-base">
            <Search className="w-5 h-5" />
            Search Available Rooms
          </button>
        </div>

        {/* Quick filters */}
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          {[
            { label: "🛏️ Bed Space from AED 500", tag: "bed-space" },
            { label: "🚪 Partition Room", tag: "partition" },
            { label: "👫 Couples Welcome", tag: "couple" },
            { label: "♀️ Female Only", tag: "female" },
            { label: "🏊 With Pool/Gym", tag: "amenity" },
          ].map(({ label, tag }) => (
            <button
              key={tag}
              className="glass rounded-full px-4 py-2 text-sm text-white/80 hover:text-white hover:bg-white/10 transition-all"
            >
              {label}
            </button>
          ))}
        </div>

        {/* Star ratings bar */}
        <div className="flex items-center justify-center gap-2 mt-10">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="w-4 h-4 fill-[#FFD700] text-[#FFD700]" />
            ))}
          </div>
          <span className="text-white/70 text-sm">
            <strong className="text-white">4.9/5</strong> from 12,000+ verified renters
          </span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-white/40 text-xs">Scroll to explore</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  );
}
