"use client";

import { Star, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-blue-50 text-[#0057FF] text-sm font-semibold px-4 py-2 rounded-full mb-4">
            Tenant Reviews
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-[#1A1A2E] mb-4">
            Loved by 48,000+ Renters
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-5 h-5 fill-[#FFD700] text-[#FFD700]" />
              ))}
            </div>
            <span className="text-[#64748B] text-sm">4.9 average from 12,000+ reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(({ name, role, area, text, rating, avatar, color }) => (
            <div
              key={name}
              className="bg-[#F8FAFF] rounded-2xl p-6 border border-gray-100 card-hover relative"
            >
              <Quote
                className="absolute top-4 right-4 w-8 h-8 opacity-10"
                style={{ color }}
              />

              {/* Stars */}
              <div className="flex mb-4">
                {Array.from({ length: rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#FFD700] text-[#FFD700]" />
                ))}
              </div>

              <p className="text-[#1A1A2E] text-sm leading-relaxed mb-6">&ldquo;{text}&rdquo;</p>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                  style={{ background: color }}
                >
                  {avatar}
                </div>
                <div>
                  <p className="font-semibold text-[#1A1A2E] text-sm">{name}</p>
                  <p className="text-[#64748B] text-xs">
                    {role} · {area}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
