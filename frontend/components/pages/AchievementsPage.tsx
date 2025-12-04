"use client";

import { useMetaMask } from "@/hooks/useMetaMask";
import { useFhevm } from "@/fhevm/useFhevm";
import { useTrashPickup } from "@/hooks/useTrashPickup";
import { ConnectWallet } from "../ConnectWallet";
import { BadgeDisplay } from "../BadgeDisplay";
import { StreakProgress } from "../StreakProgress";

const CONTRACT_ADDRESSES: Record<number, `0x${string}`> = {
  31337: "0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9" as `0x${string}`,
  11155111: "0x0000000000000000000000000000000000000000" as `0x${string}`,
};

export function AchievementsPage({
  initialMockChains,
}: {
  initialMockChains: Readonly<Record<number, string>>;
}) {
  const { provider, accounts, chainId, isConnected, connect } = useMetaMask();
  const userAddress = accounts[0];

  const {
    instance: fhevmInstance,
  } = useFhevm({
    provider,
    chainId,
    initialMockChains,
    enabled: isConnected,
  });

  const contractAddress = chainId
    ? CONTRACT_ADDRESSES[chainId]
    : undefined;

  const { stats, badgeStatus, claimBadge, isClaiming, message } = useTrashPickup({
    instance: fhevmInstance,
    contractAddress,
    provider,
    chainId,
    userAddress,
  });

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

  const streak = Number(stats?.streak || 0n);
  const totalSubs = Number(stats?.totalSubs || 0n);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 pb-12">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            🏅 Your Achievements
          </h1>
          <p className="text-xl text-gray-600">
            Unlock badges by maintaining your environmental action streak
          </p>
        </div>

        {/* Streak Progress */}
        <StreakProgress streak={streak} />

        {/* Badges Grid */}
        <div className="max-w-6xl mx-auto">
          <BadgeDisplay
            streak={streak}
            totalSubs={totalSubs}
            badgeStatus={badgeStatus || undefined}
            onClaimBadge={claimBadge}
            isClaiming={isClaiming}
          />
        </div>

        {/* Message Display */}
        {message && (
          <div className="max-w-6xl mx-auto mt-6">
            <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded-xl text-center">
              {message}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

