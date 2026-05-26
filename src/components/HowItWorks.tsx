"use client";

import { Search, Shield, MessageCircle, Key } from "lucide-react";

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Search & Filter",
    description:
      "Use our advanced filters to narrow down by area, room type, price range, and tenant preference (male, female, couple, family).",
    color: "text-[#0057FF]",
    bg: "bg-blue-50",
  },
  {
    icon: Shield,
    step: "02",
    title: "View Verified Listings",
    description:
      "Every listing is manually verified with dated badges. We check the owner, photos, and price before publishing.",
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    icon: MessageCircle,
    step: "03",
    title: "Contact via WhatsApp",
    description:
      "One tap to message the owner directly on WhatsApp. No agents, no middlemen, no commission fees — ever.",
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    icon: Key,
    step: "04",
    title: "Move In",
    description:
      "Sign a simple monthly lease, pay deposit, collect your keys. Most tenants move in within 48–72 hours.",
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 md:py-24 bg-[#F8FAFF]" id="how-it-works">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-blue-50 text-[#0057FF] text-sm font-semibold px-4 py-2 rounded-full mb-4">
            Simple Process
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-[#1A1A2E] mb-4">
            How DubaiNest Works
          </h2>
          <p className="text-[#64748B] text-base max-w-lg mx-auto">
            From search to moving in — most renters find their ideal room within 48 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(({ icon: Icon, step, title, description, color, bg }, i) => (
            <div key={title} className="relative">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[calc(100%-8px)] w-full h-px bg-gradient-to-r from-gray-200 to-transparent z-10" />
              )}

              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm card-hover h-full">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 ${bg} rounded-2xl flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${color}`} />
                  </div>
                  <span className="text-4xl font-black text-gray-100">{step}</span>
                </div>
                <h3 className="font-bold text-[#1A1A2E] text-base mb-2">{title}</h3>
                <p className="text-[#64748B] text-sm leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a href="#listings" className="btn-primary inline-flex px-8 py-4 text-base">
            Start Searching Now
          </a>
        </div>
      </div>
    </section>
  );
}
