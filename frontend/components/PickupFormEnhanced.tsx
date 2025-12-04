"use client";

import { useState } from "react";

export function PickupFormEnhanced({
  regions,
  onSubmit,
  isSubmitting,
  canSubmit,
  message,
  timeRemaining,
}: {
  regions: { code: number; name: string; emoji: string }[];
  onSubmit: (count: number, regionCode: number) => void;
  isSubmitting: boolean;
  canSubmit: boolean;
  message: string;
  timeRemaining?: bigint;
}) {
  const [count, setCount] = useState(1);
  const [regionCode, setRegionCode] = useState(regions[0]?.code || 0);
  const [selectedRegion, setSelectedRegion] = useState(regions[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (canSubmit && !isSubmitting) {
      onSubmit(count, regionCode);
    }
  };

  const formatTimeRemaining = (seconds: bigint) => {
    if (seconds === 0n) return "";
    const hours = Math.floor(Number(seconds) / 3600);
    const minutes = Math.floor((Number(seconds) % 3600) / 60);
    if (hours >= 1) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 border-2 border-primary/20">
      <div className="text-center mb-8">
        <div className="text-6xl mb-4 animate-pulse">🌱</div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Submit Your Pickup
        </h2>
        <p className="text-gray-600">
          Your data will be encrypted using FHEVM technology
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Count Input */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Number of Items (1-50)
          </label>
          <div className="relative">
            <input
              type="number"
              min="1"
              max="50"
              value={count}
              onChange={(e) => setCount(Math.max(1, Math.min(50, Number(e.target.value))))}
              className="w-full px-6 py-4 text-2xl font-bold text-center border-4 border-primary/30 rounded-2xl focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all"
              disabled={isSubmitting || !canSubmit}
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col">
              <button
                type="button"
                onClick={() => setCount(Math.min(50, count + 1))}
                disabled={isSubmitting || !canSubmit || count >= 50}
                className="text-primary hover:text-primary-dark disabled:opacity-30"
              >
                ▲
              </button>
              <button
                type="button"
                onClick={() => setCount(Math.max(1, count - 1))}
                disabled={isSubmitting || !canSubmit || count <= 1}
                className="text-primary hover:text-primary-dark disabled:opacity-30"
              >
                ▼
              </button>
            </div>
          </div>
          <div className="mt-2 flex justify-between text-xs text-gray-500">
            <span>Min: 1</span>
            <span>Max: 50</span>
          </div>
        </div>

        {/* Region Selector */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Select Region
          </label>
          <div className="grid grid-cols-2 gap-3">
            {regions.map((region) => (
              <button
                key={region.code}
                type="button"
                onClick={() => {
                  setRegionCode(region.code);
                  setSelectedRegion(region);
                }}
                disabled={isSubmitting || !canSubmit}
                className={`p-4 rounded-2xl border-2 transition-all duration-200 ${
                  regionCode === region.code
                    ? "border-primary bg-primary/10 shadow-lg scale-105"
                    : "border-gray-200 hover:border-primary/50 hover:bg-gray-50"
                } ${isSubmitting || !canSubmit ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                <div className="text-2xl mb-2">{region.emoji}</div>
                <div className="font-medium text-gray-800">{region.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Message Display */}
        {message && (
          <div
            className={`p-4 rounded-xl ${
              message.includes("Failed") || message.includes("can only")
                ? "bg-red-50 text-red-800 border-2 border-red-200"
                : message.includes("confirmed") || message.includes("success")
                ? "bg-green-50 text-green-800 border-2 border-green-200"
                : "bg-blue-50 text-blue-800 border-2 border-blue-200"
            }`}
          >
            <div className="flex items-center space-x-2">
              <span>
                {message.includes("Failed") ? "❌" : message.includes("confirmed") ? "✅" : "ℹ️"}
              </span>
              <span className="text-sm font-medium">{message}</span>
            </div>
          </div>
        )}

        {/* Cooldown Info */}
        {!canSubmit && timeRemaining && (
          <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-4">
            <div className="flex items-center space-x-2 text-yellow-800">
              <span>⏰</span>
              <span className="text-sm font-medium">
                Next submission available in: {formatTimeRemaining(timeRemaining)}
              </span>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting || !canSubmit}
          className={`w-full py-5 px-6 rounded-2xl font-bold text-lg transition-all duration-300 shadow-lg ${
            canSubmit && !isSubmitting
              ? "bg-gradient-to-r from-primary to-accent text-white hover:shadow-2xl hover:scale-105"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center space-x-2">
              <span className="animate-spin">⏳</span>
              <span>Submitting...</span>
            </span>
          ) : !canSubmit ? (
            <span>Please Wait 24 Hours</span>
          ) : (
            <span className="flex items-center justify-center space-x-2">
              <span>🌱</span>
              <span>Submit Pickup</span>
            </span>
          )}
        </button>
      </form>
    </div>
  );
}





