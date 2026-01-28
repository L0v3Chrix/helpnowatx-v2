"use client";

import { Phone, MessageCircle } from "lucide-react";

export function CrisisRibbon() {
  return (
    <div className="crisis-banner text-white py-2 px-4 text-center sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-sm sm:text-base">
        <span className="font-semibold flex items-center gap-1">
          <span className="animate-pulse-urgent">🚨</span>
          CRISIS?
        </span>
        
        <div className="flex items-center gap-2 sm:gap-4">
          <a
            href="tel:988"
            className="inline-flex items-center gap-1 hover:underline"
          >
            <Phone className="w-4 h-4" />
            <span className="font-medium">Call 988</span>
          </a>
          
          <span className="text-white/60">|</span>
          
          <a
            href="sms:741741?body=HOME"
            className="inline-flex items-center gap-1 hover:underline"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Text HOME to 741741</span>
          </a>
        </div>

        <a
          href="tel:988"
          className="ml-2 bg-white text-red-600 px-3 py-1 rounded-full text-sm font-bold hover:bg-gray-100 transition-colors hidden sm:inline-flex items-center gap-1"
        >
          <Phone className="w-3 h-3" />
          Call Now
        </a>
      </div>
    </div>
  );
}
