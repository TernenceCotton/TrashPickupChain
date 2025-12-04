"use client";

import Link from "next/link";

export function QuickActionCard({ canSubmit }: { canSubmit: boolean }) {
  return (
    <div className="bg-gradient-to-br from-primary to-accent rounded-3xl shadow-2xl p-6 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
      
      <div className="relative z-10">
        <div className="text-5xl mb-4 animate-bounce">🌱</div>
        <h3 className="text-2xl font-bold mb-2">Ready to Act?</h3>
        <p className="text-white/90 mb-6 text-sm">
          Submit your daily trash pickup and contribute to a cleaner environment
        </p>
        <Link
          href="/pickup"
          className={`inline-block w-full text-center px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
            canSubmit
              ? "bg-white text-primary hover:bg-white/90 hover:scale-105 shadow-lg"
              : "bg-white/50 text-white/70 cursor-not-allowed"
          }`}
        >
          {canSubmit ? "Pick Up Trash Now" : "Wait 24 Hours"}
        </Link>
      </div>
    </div>
  );
}





