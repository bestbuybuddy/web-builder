"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppFAB() {
  return (
    <a
      href="https://wa.me/971501234567"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl transition-all hover:scale-105 group"
      aria-label="Chat on WhatsApp"
    >
      <div className="flex items-center gap-2 px-4 py-3">
        <MessageCircle className="w-6 h-6 flex-shrink-0" />
        <span className="text-sm font-semibold max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap">
          Chat on WhatsApp
        </span>
      </div>
    </a>
  );
}
