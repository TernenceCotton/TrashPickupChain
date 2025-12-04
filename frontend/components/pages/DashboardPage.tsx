"use client";

import { useMetaMask } from "@/hooks/useMetaMask";
import { useFhevm } from "@/fhevm/useFhevm";
import { useTrashPickup } from "@/hooks/useTrashPickup";
import { ConnectWallet } from "../ConnectWallet";
import { StatsOverview } from "../StatsOverview";
import { TrendChart } from "../TrendChart";
import { GlobalHeatmap } from "../GlobalHeatmap";
import { QuickActionCard } from "../QuickActionCard";
import Link from "next/link";

const CONTRACT_ADDRESSES: Record<number, `0x${string}`> = {
  31337: "0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9" as `0x${string}`,
  11155111: "0x0000000000000000000000000000000000000000" as `0x${string}`,
};

export function DashboardPage({
  initialMockChains,
}: {
  initialMockChains: Readonly<Record<number, string>>;
}) {
  const { provider, accounts, chainId, isConnected, connect } = useMetaMask();
  const userAddress = accounts[0];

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
    logs,
    stats,
    canSubmit,
    isRefreshing,
    isDecrypting,
    refreshLogs,
    decryptLogs,
  } = useTrashPickup({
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
          <p className="text-gray-600">
            The TrashPickup contract is not deployed on chain ID {chainId}.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 pb-12">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            🌱 Welcome to TrashPickupChain
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Track your environmental impact with privacy-preserving encryption
          </p>
          <Link
            href="/pickup"
            className="inline-flex items-center space-x-2 bg-primary text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-primary-dark transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            <span>🌱</span>
            <span>Pick Up Trash Today</span>
          </Link>
        </div>

        {/* Stats Overview */}
        <StatsOverview
          stats={stats}
          canSubmit={canSubmit}
          fhevmStatus={fhevmStatus}
        />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Trend Chart */}
          <div className="lg:col-span-2">
            <TrendChart
              logs={logs}
              isRefreshing={isRefreshing}
              isDecrypting={isDecrypting}
              onRefresh={refreshLogs}
              onDecrypt={decryptLogs}
            />
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <QuickActionCard canSubmit={canSubmit?.canSubmit ?? false} />
            <GlobalHeatmap />
          </div>
        </div>
      </div>
    </div>
  );
}

