"use client";

const buildings = [
  "🏙️ Princess Tower",
  "🌊 Dubai Marina Walk",
  "🏖️ JBR The Walk",
  "✨ Elite Residence",
  "🌆 Torch Tower",
  "🏢 Park Island",
  "🌟 Marina Gate",
  "🏛️ Cayan Tower",
  "🌴 Palm Jumeirah",
  "💫 Almas Tower",
  "🏙️ Jumeirah Lake Towers",
  "🌊 The Address Marina",
  "✨ Marriott Harbour",
  "🌆 Trident Grand",
];

export default function MarqueeTicker() {
  const items = [...buildings, ...buildings];

  return (
    <div className="bg-[#0A0F1E] border-y border-white/5 py-3 overflow-hidden">
      <div
        className="flex gap-12 whitespace-nowrap"
        style={{
          animation: "marquee 30s linear infinite",
          width: "max-content",
        }}
      >
        {items.map((item, i) => (
          <span key={i} className="text-white/40 text-sm font-medium flex-shrink-0">
            {item}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
