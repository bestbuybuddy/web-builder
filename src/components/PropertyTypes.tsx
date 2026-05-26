"use client";

import { Bed, DoorOpen, Home, ArrowRight } from "lucide-react";

const types = [
  {
    icon: Bed,
    title: "Bed Space",
    subtitle: "From AED 500/month",
    description:
      "Shared rooms in premium buildings. Perfect for single expats and students. Furnished with AC, WiFi and shared kitchen included.",
    tag: "Most Affordable",
    tagColor: "bg-green-500",
    gradient: "from-blue-600 to-blue-800",
    features: ["Shared kitchen", "WiFi included", "AC included", "Laundry access"],
    count: "2,100+ listings",
  },
  {
    icon: DoorOpen,
    title: "Partition Room",
    subtitle: "From AED 1,200/month",
    description:
      "Semi-private partitioned spaces ideal for couples or those wanting more privacy. Many include private bathrooms.",
    tag: "Most Popular",
    tagColor: "bg-[#0057FF]",
    gradient: "from-indigo-600 to-purple-800",
    features: ["Semi-private space", "Suitable for couples", "Furnished", "Some with private bath"],
    count: "1,800+ listings",
  },
  {
    icon: Home,
    title: "Full Room",
    subtitle: "From AED 2,000/month",
    description:
      "Fully private rooms in shared apartments. Best for those wanting complete privacy with shared common areas.",
    tag: "Most Private",
    tagColor: "bg-purple-600",
    gradient: "from-purple-600 to-pink-800",
    features: ["100% private", "Own key & lock", "Shared kitchen/living", "Long-term options"],
    count: "1,300+ listings",
  },
];

export default function PropertyTypes() {
  return (
    <section className="py-16 md:py-24 bg-white" id="listings">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-blue-50 text-[#0057FF] text-sm font-semibold px-4 py-2 rounded-full mb-4">
            Room Types
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-[#1A1A2E] mb-4">
            Choose the Right Space for You
          </h2>
          <p className="text-[#64748B] text-base max-w-xl mx-auto">
            From budget bed spaces to fully private rooms — we have options for every lifestyle and budget.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {types.map(({ icon: Icon, title, subtitle, description, tag, tagColor, gradient, features, count }) => (
            <div
              key={title}
              className="rounded-2xl overflow-hidden card-hover border border-gray-100 shadow-sm group"
            >
              {/* Card top — gradient */}
              <div className={`bg-gradient-to-br ${gradient} p-8 relative`}>
                <span className={`inline-block ${tagColor} text-white text-xs font-bold px-3 py-1 rounded-full mb-4`}>
                  {tag}
                </span>
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-1">{title}</h3>
                <p className="text-white/80 font-semibold">{subtitle}</p>
              </div>

              {/* Card body */}
              <div className="bg-white p-6">
                <p className="text-[#64748B] text-sm mb-4">{description}</p>
                <ul className="space-y-2 mb-6">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-[#1A1A2E]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0057FF] flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#64748B]">{count}</span>
                  <button className="flex items-center gap-1 text-[#0057FF] text-sm font-semibold hover:gap-2 transition-all group-hover:gap-2">
                    Browse <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
