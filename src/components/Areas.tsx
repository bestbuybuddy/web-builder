"use client";

import { ArrowRight } from "lucide-react";
import { areas } from "@/lib/data";

const areaGradients = [
  "from-blue-500 to-blue-700",
  "from-cyan-500 to-blue-600",
  "from-indigo-500 to-purple-700",
  "from-violet-500 to-purple-700",
  "from-sky-500 to-blue-700",
  "from-teal-500 to-green-700",
];

export default function Areas() {
  return (
    <section className="py-16 md:py-24 bg-white" id="areas">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-blue-50 text-[#0057FF] text-sm font-semibold px-4 py-2 rounded-full mb-4">
            Popular Areas
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-[#1A1A2E] mb-4">
            Browse by Neighbourhood
          </h2>
          <p className="text-[#64748B] text-base max-w-lg mx-auto">
            All areas near Dubai&apos;s best metro lines, beaches, and business hubs.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {areas.map(({ name, count, icon }, i) => (
            <button
              key={name}
              className={`relative rounded-2xl overflow-hidden card-hover group bg-gradient-to-br ${areaGradients[i % areaGradients.length]} p-6 text-left`}
            >
              <div className="text-4xl mb-3">{icon}</div>
              <h3 className="text-white font-bold text-lg mb-1">{name}</h3>
              <p className="text-white/70 text-sm mb-4">{count.toLocaleString()} listings</p>
              <div className="flex items-center gap-1 text-white/90 text-sm font-medium group-hover:gap-2 transition-all">
                Browse <ArrowRight className="w-4 h-4" />
              </div>
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
