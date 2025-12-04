"use client";

import { useState } from "react";

const BADGES = [
  {
    id: "bronze",
    name: "Bronze Badge",
    emoji: "🥉",
    requirement: 1,
    description: "1 day streak",
    color: "from-amber-600 to-amber-800",
    borderColor: "border-amber-500",
    badgeType: 0, // BadgeType.Bronze
  },
  {
    id: "silver",
    name: "Silver Badge",
    emoji: "🥈",
    requirement: 1,
    description: "1 day streak",
    color: "from-gray-400 to-gray-600",
    borderColor: "border-gray-400",
    badgeType: 1, // BadgeType.Silver
  },
  {
    id: "gold",
    name: "Gold Badge",
    emoji: "🥇",
    requirement: 1,
    description: "1 day streak",
    color: "from-yellow-400 to-yellow-600",
    borderColor: "border-yellow-400",
    badgeType: 2, // BadgeType.Gold
  },
];

export function BadgeDisplay({
  streak,
  totalSubs,
  badgeStatus,
  onClaimBadge,
  isClaiming,
}: {
  streak: number;
  totalSubs: number;
  badgeStatus?: {
    canClaimBronze: boolean;
    canClaimSilver: boolean;
    canClaimGold: boolean;
    hasBronze: boolean;
    hasSilver: boolean;
    hasGold: boolean;
  };
  onClaimBadge?: (badgeType: number) => Promise<void>;
  isClaiming?: boolean;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {BADGES.map((badge) => {
        const isUnlocked = streak >= badge.requirement;
        const progress = Math.min((streak / badge.requirement) * 100, 100);
        
        // Check badge status
        let canClaim = false;
        let hasBadge = false;
        
        if (badgeStatus) {
          if (badge.id === "bronze") {
            canClaim = badgeStatus.canClaimBronze;
            hasBadge = badgeStatus.hasBronze;
          } else if (badge.id === "silver") {
            canClaim = badgeStatus.canClaimSilver;
            hasBadge = badgeStatus.hasSilver;
          } else if (badge.id === "gold") {
            canClaim = badgeStatus.canClaimGold;
            hasBadge = badgeStatus.hasGold;
          }
        }

        return (
          <div
            key={badge.id}
            className={`bg-white rounded-3xl shadow-xl p-8 border-4 transition-all duration-300 ${
              isUnlocked || hasBadge
                ? `${badge.borderColor} hover:shadow-2xl hover:scale-105`
                : "border-gray-200 opacity-60"
            }`}
          >
            {/* Badge Icon */}
            <div className="text-center mb-6">
              <div
                className={`text-8xl mb-4 ${
                  isUnlocked || hasBadge ? "animate-bounce" : "grayscale"
                }`}
              >
                {badge.emoji}
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                {badge.name}
              </h3>
              <p className="text-sm text-gray-600">{badge.description}</p>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Progress</span>
                <span className="font-bold text-gray-800">
                  {streak}/{badge.requirement} days
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${badge.color} rounded-full transition-all duration-500 ${
                    isUnlocked || hasBadge ? "animate-pulse" : ""
                  }`}
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>

            {/* Status */}
            <div className="text-center">
              {hasBadge ? (
                <div className="inline-flex items-center space-x-2 px-4 py-2 bg-green-100 text-green-800 rounded-full">
                  <span>✅</span>
                  <span className="font-semibold">Claimed!</span>
                </div>
              ) : canClaim && onClaimBadge ? (
                <button
                  onClick={() => onClaimBadge(badge.badgeType)}
                  disabled={isClaiming}
                  className="w-full px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  {isClaiming ? "Claiming..." : "Claim Badge"}
                </button>
              ) : isUnlocked ? (
                <div className="inline-flex items-center space-x-2 px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full">
                  <span>🔓</span>
                  <span className="font-semibold">Unlocked!</span>
                </div>
              ) : (
                <div className="text-sm text-gray-500">
                  {badge.requirement - streak} more days needed
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

