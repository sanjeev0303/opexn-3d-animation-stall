"use client";

import React, { useState, useEffect } from "react";
import { Users } from "lucide-react";

interface ActiveUsersBadgeProps {
  className?: string;
}

export const ActiveUsersBadge = ({ className = "" }: ActiveUsersBadgeProps) => {
  const [activeUsers, setActiveUsers] = useState<number | null>(null);

  useEffect(() => {

    let sessionId = sessionStorage.getItem("visitor_session_id");
    if (!sessionId) {
      sessionId = Math.random().toString(36).substring(2) + Date.now().toString(36);
      sessionStorage.setItem("visitor_session_id", sessionId);
    }

    const updatePresence = async () => {
      try {

        await fetch("/api/visitors", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId }),
        });

        const res = await fetch("/api/visitors");
        if (res.ok) {
          const data = await res.json();
          setActiveUsers(data.count);
        }
      } catch (error) {
        console.error("Failed to update visitor presence", error);
      }
    };

    updatePresence();

    const interval = setInterval(updatePresence, 60000);

    return () => clearInterval(interval);
  }, []);

  
  if (activeUsers === null) return null;

  return (
    <div className={`flex items-center gap-2 bg-black/40 backdrop-blur-md border border-white/10 rounded-full px-3 py-1.5 text-white shadow-lg ${className}`}>
      <div className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
      </div>
      <Users className="w-4 h-4 text-white/80" />
      <span className="text-sm font-medium tabular-nums">{activeUsers}</span>
      <span className="text-xs text-white/60 hidden sm:inline">online</span>
    </div>
  );
};
