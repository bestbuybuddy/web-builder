"use client";

import { Home, Phone, Mail, MapPin, MessageCircle } from "lucide-react";

const links = {
  Rentals: ["Bed Spaces", "Partition Rooms", "Full Rooms", "Short Stay", "Long Term"],
  Areas: ["Dubai Marina", "JBR", "JLT", "Downtown Dubai", "Business Bay", "Deira"],
  Company: ["About Us", "How It Works", "List Your Room", "Trust & Safety", "Blog"],
  Support: ["Help Center", "Contact Us", "Tenant Rights", "Report a Listing", "FAQ"],
};

export default function Footer() {
  return (
    <footer className="bg-[#0A0F1E] text-white">
      {/* CTA Banner */}
      <div className="bg-[#0057FF] py-12">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">Ready to Find Your Room?</h3>
            <p className="text-blue-200">Join 48,000+ expats who found their home through DubaiNest.</p>
          </div>
          <div className="flex gap-4 flex-wrap">
            <a
              href="https://wa.me/971501234567"
              className="btn-gold px-6 py-3 flex items-center gap-2 text-sm"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
            <a href="#listings" className="bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-xl text-sm font-semibold transition-colors">
              Browse Listings
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0057FF] to-[#00A3FF] flex items-center justify-center">
                <Home className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold">
                Dubai<span style={{ color: "#FFD700" }}>Nest</span>
              </span>
            </a>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              The trusted marketplace for bed spaces, partition rooms, and full rooms across Dubai. Direct from owners. Zero commission.
            </p>
            <div className="space-y-3">
              <a href="tel:+971501234567" className="flex items-center gap-2 text-white/60 hover:text-white text-sm transition-colors">
                <Phone className="w-4 h-4" />
                +971 50 123 4567
              </a>
              <a href="mailto:hello@dubainest.ae" className="flex items-center gap-2 text-white/60 hover:text-white text-sm transition-colors">
                <Mail className="w-4 h-4" />
                hello@dubainest.ae
              </a>
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                Dubai Marina, Dubai, UAE
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="font-semibold text-white mb-4 text-sm">{heading}</h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-white/50 hover:text-white text-sm transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © 2026 DubaiNest. All rights reserved. RERA Licensed Marketplace.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <a key={item} href="#" className="text-white/40 hover:text-white text-sm transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
