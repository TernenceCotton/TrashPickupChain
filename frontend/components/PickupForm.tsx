"use client";

import { useState } from "react";

export function PickupForm({
  regions,
  onSubmit,
  isSubmitting,
  canSubmit,
  message,
}: {
  regions: { code: number; name: string }[];
  onSubmit: (count: number, regionCode: number) => void;
  isSubmitting: boolean;
  canSubmit: boolean;
  message: string;
}) {
  const [count, setCount] = useState(1);
  const [regionCode, setRegionCode] = useState(regions[0]?.code || 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (canSubmit && !isSubmitting) {
      onSubmit(count, regionCode);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        🌱 Pick Up Trash Today
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Number of Items (1-50)
          </label>
          <input
            type="number"
            min="1"
            max="50"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            disabled={isSubmitting || !canSubmit}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Region
          </label>
          <select
            value={regionCode}
            onChange={(e) => setRegionCode(Number(e.target.value))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            disabled={isSubmitting || !canSubmit}
          >
            {regions.map((region) => (
              <option key={region.code} value={region.code}>
                {region.name}
              </option>
            ))}
          </select>
        </div>

        {message && (
          <div
            className={`p-4 rounded-lg ${
              message.includes("Failed") || message.includes("can only")
                ? "bg-red-50 text-red-800"
                : "bg-green-50 text-green-800"
            }`}
          >
            {message}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting || !canSubmit}
          className="w-full bg-primary text-white py-4 px-6 rounded-xl font-semibold text-lg hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
        >
          {isSubmitting
            ? "Submitting..."
            : !canSubmit
            ? "Please wait 24 hours"
            : "Submit Pickup 🌱"}
        </button>
      </form>
    </div>
  );
}





