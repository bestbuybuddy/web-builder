"use client";

import { Shield, BadgeCheck, Zap, MessageCircle, Lock, HeartHandshake } from "lucide-react";

const trustItems = [
  {
    icon: Shield,
    title: "Verified Listings Only",
    desc: "Every room is manually inspected and verified before publishing. Outdated or fake listings are removed within 24 hours.",
    color: "text-[#0057FF]",
    bg: "bg-blue-50",
  },
  {
    icon: BadgeCheck,
    title: "Verified Owners",
    desc: "All property owners go through WhatsApp verification and Emirates ID check. You know exactly who you're dealing with.",
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    icon: Zap,
    title: "Fast Response",
    desc: "Our owners are required to respond within 1 hour. Average response time across all listings is under 45 minutes.",
    color: "text-yellow-600",
    bg: "bg-yellow-50",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp-First Contact",
    desc: "No contact forms. No email delays. Direct WhatsApp access to the property owner — the preferred method in the UAE.",
    color: "text-green-700",
    bg: "bg-green-50",
  },
  {
    icon: Lock,
    title: "Zero Commission",
    desc: "We never charge renters. No broker fees, no admin fees, no hidden charges. The price you see is the price you pay.",
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    icon: HeartHandshake,
    title: "Tenant-First Policy",
    desc: "If a listing doesn't match what's advertised, we issue a refund of any platform fees and help you find an alternative.",
    color: "text-red-600",
    bg: "bg-red-50",
  },
];

export default function TrustSection() {
  return (
    <section className="py-16 md:py-24 gradient-hero">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <span className="inline-block glass text-white text-sm font-semibold px-4 py-2 rounded-full mb-4">
            Why DubaiNest
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            The Safest Way to Rent in Dubai
          </h2>
          <p className="text-white/60 text-base max-w-lg mx-auto">
            We built DubaiNest because finding a room in Dubai shouldn&apos;t require an agent, a deposit to a stranger, or a leap of faith.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trustItems.map(({ icon: Icon, title, desc, color, bg }) => (
            <div key={title} className="glass rounded-2xl p-6 card-hover">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-white text-base mb-2">{title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
