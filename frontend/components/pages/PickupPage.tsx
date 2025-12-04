"use client";

import { useState, useEffect } from "react";
import { useMetaMask } from "@/hooks/useMetaMask";
import { useFhevm } from "@/fhevm/useFhevm";
import { useTrashPickup } from "@/hooks/useTrashPickup";
import { ConnectWallet } from "../ConnectWallet";
import { PickupFormEnhanced } from "../PickupFormEnhanced";
import { SubmissionAnimation } from "../SubmissionAnimation";

const CONTRACT_ADDRESSES: Record<number, `0x${string}`> = {
  31337: "0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9" as `0x${string}`,
  11155111: "0x0000000000000000000000000000000000000000" as `0x${string}`,
};

const REGIONS = [
  { code: 0x010000, name: "Beijing", emoji: "🏛️" },
  { code: 0x020000, name: "Shanghai", emoji: "🌆" },
  { code: 0x030000, name: "Guangzhou", emoji: "🏙️" },
  { code: 0x040000, name: "Shenzhen", emoji: "🌃" },
  { code: 0x050000, name: "Hangzhou", emoji: "🏞️" },
  { code: 0x060000, name: "Chengdu", emoji: "🐼" },
  { code: 0x070000, name: "Xi'an", emoji: "🏯" },
  { code: 0x080000, name: "Nanjing", emoji: "🏮" },
];

export function PickupPage({
  initialMockChains,
}: {
  initialMockChains: Readonly<Record<number, string>>;
}) {
  const { provider, accounts, chainId, isConnected, connect } = useMetaMask();
  const userAddress = accounts[0];
  const [showAnimation, setShowAnimation] = useState(false);

  const {
    instance: fhevmInstance,
    status: fhevmStatus,
  } = useFhevm({
    provider,
    chainId,
    initialMockChains,
    enabled: isConnected,
  });

  const contractAddress = chainId
    ? CONTRACT_ADDRESSES[chainId]
    : undefined;

  const {
    stats,
    canSubmit,
    isSubmitting,
    message,
    submitPickup,
    refreshStats,
  } = useTrashPickup({
    instance: fhevmInstance,
    contractAddress,
    provider,
    chainId,
    userAddress,
  });

  useEffect(() => {
    if (message?.includes("confirmed") || message?.includes("Transaction confirmed")) {
      setShowAnimation(true);
      setTimeout(() => setShowAnimation(false), 3000);
      refreshStats();
    }
  }, [message, refreshStats]);

  if (!isConnected) {
    return <ConnectWallet onConnect={connect} />;
  }

  if (!contractAddress || contractAddress === "0x0000000000000000000000000000000000000000") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Contract Not Deployed
          </h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 pb-12">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            🌱 Pick Up Trash Today
          </h1>
          <p className="text-xl text-gray-600">
            Submit your environmental action with privacy-preserving encryption
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form Section */}
            <div className="lg:col-span-2">
              <PickupFormEnhanced
                regions={REGIONS}
                onSubmit={submitPickup}
                isSubmitting={isSubmitting}
                canSubmit={canSubmit?.canSubmit ?? false}
                message={message}
                timeRemaining={canSubmit?.timeRemaining}
              />
            </div>

            {/* Info Section */}
            <div className="space-y-6">
              <div className="bg-white rounded-3xl shadow-xl p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  📊 Your Progress
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Total Submissions</div>
                    <div className="text-3xl font-bold text-primary">
                      {stats?.totalSubs.toString() || "0"}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Current Streak</div>
                    <div className="text-3xl font-bold text-accent">
                      {stats?.streak.toString() || "0"} days
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl shadow-xl p-6 border-2 border-primary/20">
                <h3 className="text-lg font-bold text-gray-800 mb-3">
                  🔐 Privacy Protected
                </h3>
                <p className="text-sm text-gray-600">
                  Your location and count data are encrypted using FHEVM technology.
                  Only you can decrypt your own data.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Animation Overlay */}
        {showAnimation && <SubmissionAnimation />}
      </div>
    </div>
  );
}

