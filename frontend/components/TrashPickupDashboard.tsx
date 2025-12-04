"use client";

import { useState } from "react";
import { useMetaMask } from "@/hooks/useMetaMask";
import { useFhevm } from "@/fhevm/useFhevm";
import { useTrashPickup } from "@/hooks/useTrashPickup";
import { ConnectWallet } from "./ConnectWallet";
import { PickupForm } from "./PickupForm";
import { StatsCard } from "./StatsCard";
import { LogsChart } from "./LogsChart";

const CONTRACT_ADDRESSES: Record<number, `0x${string}`> = {
  31337: "0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9" as `0x${string}`, // localhost
  11155111: "0x0000000000000000000000000000000000000000" as `0x${string}`, // sepolia - 需要部署后更新
};

const REGIONS = [
  { code: 0x010000, name: "Beijing" },
  { code: 0x020000, name: "Shanghai" },
  { code: 0x030000, name: "Guangzhou" },
  { code: 0x040000, name: "Shenzhen" },
  { code: 0x050000, name: "Hangzhou" },
];

export function TrashPickupDashboard({
  initialMockChains,
}: {
  initialMockChains: Readonly<Record<number, string>>;
}) {
  const { provider, accounts, chainId, isConnected, connect, getSigner } =
    useMetaMask();
  const userAddress = accounts[0];

  const {
    instance: fhevmInstance,
    status: fhevmStatus,
    error: fhevmError,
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
    isSubmitting,
    isDecrypting,
    isRefreshing,
    message,
    submitPickup,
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
      <div className="min-h-screen bg-gradient-to-br from-primary-light to-accent flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Contract Not Deployed
          </h2>
          <p className="text-gray-600">
            The TrashPickup contract is not deployed on chain ID {chainId}.
            Please deploy it first.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-light to-accent">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            🌱 TrashPickupChain
          </h1>
          <p className="text-white/80">Privacy-preserving environmental action</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <PickupForm
              regions={REGIONS}
              onSubmit={submitPickup}
              isSubmitting={isSubmitting}
              canSubmit={canSubmit?.canSubmit ?? false}
              message={message}
            />
          </div>

          <div>
            <StatsCard
              stats={stats}
              fhevmStatus={fhevmStatus}
              fhevmError={fhevmError}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-800">
              Your Pickup History
            </h2>
            <div className="flex gap-2">
              <button
                onClick={refreshLogs}
                disabled={isRefreshing}
                className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark disabled:opacity-50"
              >
                {isRefreshing ? "Refreshing..." : "Refresh"}
              </button>
              <button
                onClick={decryptLogs}
                disabled={isDecrypting || logs.length === 0}
                className="px-4 py-2 bg-secondary text-white rounded-lg hover:bg-secondary-light disabled:opacity-50"
              >
                {isDecrypting ? "Decrypting..." : "Decrypt"}
              </button>
            </div>
          </div>

          <LogsChart logs={logs} />
        </div>
      </div>
    </div>
  );
}

