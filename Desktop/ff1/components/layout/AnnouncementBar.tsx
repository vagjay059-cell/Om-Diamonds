"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { X } from "lucide-react";

interface AnnouncementBarProps {
  messages: string[];
}

export default function AnnouncementBar({ messages }: AnnouncementBarProps) {
  // One segment containing 3 copies of the messages to ensure wide coverage
  const segment = (
    <div className="flex shrink-0 items-center">
      {[...Array(3)].map((_, groupIdx) => (
        <div key={groupIdx} className="flex items-center">
          {messages.map((msg, i) => (
            <div key={i} className="marquee-item">
              <span>{msg}</span>
              <span className="marquee-dot" aria-hidden="true">•</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );

  return (
    <div className="announcement-bar relative z-50">
      <div className="marquee-container">
        {/* Render twice for a seamless infinite loop with translateX(-50%) */}
        <div className="marquee-content">
          {segment}
          {segment}
        </div>
      </div>
    </div>
  );
}
