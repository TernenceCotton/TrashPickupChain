"use client";

import { ethers } from "ethers";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FhevmInstance } from "@/fhevm/fhevmTypes";
import { FhevmDecryptionSignature } from "@/fhevm/FhevmDecryptionSignature";
import { LocalStorageGenericStringStorage } from "@/fhevm/internal/GenericStringStorage";

const TRASHPICKUP_ABI = [
  "function submitPickup(bytes32 encryptedCount, bytes encryptedCountProof, bytes32 encryptedRegion, bytes encryptedRegionProof)",
  "function getUserLogCount(address user) view returns (uint256)",
  "function getEncryptedLog(address user, uint256 index) view returns (tuple(bytes32 encryptedCount, bytes32 encryptedRegion, uint256 timestamp))",
  "function getEncryptedLogs(address user) view returns (tuple(bytes32 encryptedCount, bytes32 encryptedRegion, uint256 timestamp)[])",
  "function getUserStats(address user) view returns (uint256 totalSubs, uint256 currentStreak, uint256 lastTime)",
  "function canSubmit(address user) view returns (bool canSubmit, uint256 timeRemaining)",
  "function getUserBadgeStatus(address user) view returns (bool canClaimBronze, bool canClaimSilver, bool canClaimGold, bool hasBronze, bool hasSilver, bool hasGold)",
  "function claimBadge(uint8 badgeType)",
  "event PickupSubmitted(address indexed user, uint256 timestamp, uint256 submissionIndex)",
  "event BadgeClaimed(address indexed user, uint8 badgeType)",
] as const;

export type EncryptedLog = {
  encryptedCount: string;
  encryptedRegion: string;
  timestamp: bigint;
  index: number;
};

export type DecryptedLog = {
  count: bigint;
  region: bigint;
  timestamp: bigint;
  index: number;
};

export type Log = EncryptedLog | DecryptedLog;

export function useTrashPickup(parameters: {
  instance: FhevmInstance | undefined;
  contractAddress: `0x${string}` | undefined;
  provider: ethers.Eip1193Provider | undefined;
  chainId: number | undefined;
  userAddress: string | undefined;
}) {
  const { instance, contractAddress, provider, chainId, userAddress } =
    parameters;

  const [logs, setLogs] = useState<Log[]>([]);
  const [stats, setStats] = useState<{
    totalSubs: bigint;
    streak: bigint;
    lastTime: bigint;
  } | null>(null);
  const [canSubmit, setCanSubmit] = useState<{
    canSubmit: boolean;
    timeRemaining: bigint;
  } | null>(null);
  const [badgeStatus, setBadgeStatus] = useState<{
    canClaimBronze: boolean;
    canClaimSilver: boolean;
    canClaimGold: boolean;
    hasBronze: boolean;
    hasSilver: boolean;
    hasGold: boolean;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isClaiming, setIsClaiming] = useState(false);
  const [message, setMessage] = useState("");

  const storage = useMemo(
    () => new LocalStorageGenericStringStorage(),
    []
  );

  const refreshStats = useCallback(async () => {
    if (!contractAddress || !provider || !userAddress) return;

    try {
      const ethersProvider = new ethers.BrowserProvider(provider);
      const contract = new ethers.Contract(
        contractAddress,
        TRASHPICKUP_ABI,
        ethersProvider
      );
      const [totalSubs, streak, lastTime] = await contract.getUserStats(
        userAddress
      );
      setStats({
        totalSubs: BigInt(totalSubs.toString()),
        streak: BigInt(streak.toString()),
        lastTime: BigInt(lastTime.toString()),
      });

      const [canSubmitNow, timeRemaining] = await contract.canSubmit(
        userAddress
      );
      setCanSubmit({
        canSubmit: canSubmitNow,
        timeRemaining: BigInt(timeRemaining.toString()),
      });

      // Refresh badge status
      const [
        canClaimBronze,
        canClaimSilver,
        canClaimGold,
        hasBronze,
        hasSilver,
        hasGold,
      ] = await contract.getUserBadgeStatus(userAddress);
      setBadgeStatus({
        canClaimBronze,
        canClaimSilver,
        canClaimGold,
        hasBronze,
        hasSilver,
        hasGold,
      });
    } catch (error) {
      console.error("Failed to refresh stats:", error);
    }
  }, [contractAddress, provider, userAddress]);

  const refreshLogs = useCallback(async () => {
    if (!contractAddress || !provider || !userAddress) return;

    setIsRefreshing(true);
    try {
      const ethersProvider = new ethers.BrowserProvider(provider);
      const contract = new ethers.Contract(
        contractAddress,
        TRASHPICKUP_ABI,
        ethersProvider
      );
      const logCount = await contract.getUserLogCount(userAddress);
      const count = Number(logCount.toString());

      if (count === 0) {
        setLogs([]);
        setIsRefreshing(false);
        return;
      }

      const encryptedLogs = await contract.getEncryptedLogs(userAddress);
      setLogs(
        encryptedLogs.map((log: any, index: number): EncryptedLog => ({
          encryptedCount: log.encryptedCount,
          encryptedRegion: log.encryptedRegion,
          timestamp: BigInt(log.timestamp.toString()),
          index,
        }))
      );
    } catch (error) {
      console.error("Failed to refresh logs:", error);
      setMessage("Failed to load logs");
    } finally {
      setIsRefreshing(false);
    }
  }, [contractAddress, provider, userAddress]);

  const decryptLogs = useCallback(async () => {
    if (!instance || !contractAddress || !provider || !userAddress) return;

    // Filter out already decrypted logs
    const encryptedLogs = logs.filter(
      (log): log is EncryptedLog => "encryptedCount" in log
    );

    if (encryptedLogs.length === 0) {
      setMessage("No encrypted logs to decrypt");
      return;
    }

    setIsDecrypting(true);
    setMessage("Please sign the message to decrypt your data...");

    try {
      const signer = await new ethers.BrowserProvider(provider).getSigner();

      // Generate a new keypair for decryption
      const { publicKey, privateKey } = instance.generateKeypair();

      // Force user to sign - do NOT use loadOrSign which loads from cache
      // Instead, directly create a new signature which will always prompt the user
      const sig = await FhevmDecryptionSignature.new(
        instance,
        [contractAddress],
        publicKey,
        privateKey,
        signer
      );

      if (!sig) {
        setMessage("Signature cancelled or failed by user");
        setIsDecrypting(false);
        return;
      }

      console.log("User signed decryption request successfully");

      setMessage("Decrypting logs...");

      const handles = encryptedLogs.map((log) => ({
        handle: log.encryptedCount,
        contractAddress,
      }));

      const decryptedCounts = await instance.userDecrypt(
        handles,
        sig.privateKey,
        sig.publicKey,
        sig.signature,
        sig.contractAddresses,
        sig.userAddress,
        sig.startTimestamp,
        sig.durationDays
      );

      const regionHandles = encryptedLogs.map((log) => ({
        handle: log.encryptedRegion,
        contractAddress,
      }));

      const decryptedRegions = await instance.userDecrypt(
        regionHandles,
        sig.privateKey,
        sig.publicKey,
        sig.signature,
        sig.contractAddresses,
        sig.userAddress,
        sig.startTimestamp,
        sig.durationDays
      );

      const decryptedLogs: DecryptedLog[] = encryptedLogs.map((log) => ({
        count: BigInt((decryptedCounts[log.encryptedCount as `0x${string}`] as bigint | undefined)?.toString() || "0"),
        region: BigInt(
          (decryptedRegions[log.encryptedRegion as `0x${string}`] as bigint | undefined)?.toString() || "0"
        ),
        timestamp: log.timestamp,
        index: log.index,
      }));

      // Replace encrypted logs with decrypted ones
      setLogs((prevLogs) => {
        const decryptedIndices = new Set(decryptedLogs.map((l) => l.index));
        // Keep any logs that are already decrypted or not in the decrypted set
        const otherLogs = prevLogs.filter(
          (log) => "count" in log || !decryptedIndices.has(log.index)
        );
        return [...otherLogs, ...decryptedLogs];
      });

      setMessage("Logs decrypted successfully");
    } catch (error: any) {
      console.error("Failed to decrypt logs:", error);
      if (error.message?.includes("User rejected") || error.message?.includes("denied")) {
        setMessage("Decryption cancelled by user");
      } else {
        setMessage("Failed to decrypt logs");
      }
    } finally {
      setIsDecrypting(false);
    }
  }, [instance, contractAddress, provider, userAddress, logs, storage]);

  const submitPickup = useCallback(
    async (count: number, regionCode: number) => {
      if (!instance || !contractAddress || !provider || !userAddress) {
        setMessage("Not connected");
        return;
      }

      if (count < 1 || count > 50) {
        setMessage("Count must be between 1 and 50");
        return;
      }

      setIsSubmitting(true);
      setMessage("Encrypting data...");

      try {
        const signer = await new ethers.BrowserProvider(provider).getSigner();

        // Encrypt count
        const countInput = instance.createEncryptedInput(
          contractAddress,
          userAddress
        );
        countInput.add16(count);
        const countEnc = await countInput.encrypt();

        // Encrypt region
        const regionInput = instance.createEncryptedInput(
          contractAddress,
          userAddress
        );
        regionInput.add32(regionCode);
        const regionEnc = await regionInput.encrypt();

        setMessage("Submitting transaction...");

        const contract = new ethers.Contract(
          contractAddress,
          TRASHPICKUP_ABI,
          signer
        );

        const tx = await contract.submitPickup(
          countEnc.handles[0],
          countEnc.inputProof,
          regionEnc.handles[0],
          regionEnc.inputProof
        );

        setMessage(`Transaction submitted: ${tx.hash}`);

        await tx.wait();

        setMessage("Transaction confirmed!");
        await refreshLogs();
        await refreshStats();
      } catch (error: any) {
        console.error("Failed to submit pickup:", error);
        if (error.message?.includes("Already submitted today")) {
          setMessage("You can only submit once per day");
        } else {
          setMessage(`Failed: ${error.message || "Unknown error"}`);
        }
      } finally {
        setIsSubmitting(false);
      }
    },
    [instance, contractAddress, provider, userAddress, refreshLogs, refreshStats]
  );

  const claimBadge = useCallback(
    async (badgeType: number) => {
      if (!contractAddress || !provider || !userAddress) {
        setMessage("Not connected");
        return;
      }

      setIsClaiming(true);
      setMessage("Claiming badge...");

      try {
        const signer = await new ethers.BrowserProvider(provider).getSigner();
        const contract = new ethers.Contract(
          contractAddress,
          TRASHPICKUP_ABI,
          signer
        );

        const tx = await contract.claimBadge(badgeType);
        setMessage(`Transaction submitted: ${tx.hash}`);

        await tx.wait();

        setMessage("Badge claimed successfully!");
        await refreshStats(); // Refresh to update badge status
      } catch (error: any) {
        console.error("Failed to claim badge:", error);
        if (error.message?.includes("already claimed")) {
          setMessage("Badge already claimed");
        } else if (error.message?.includes("Need at least")) {
          setMessage("You need at least 1 day streak to claim a badge");
        } else {
          setMessage(`Failed: ${error.message || "Unknown error"}`);
        }
      } finally {
        setIsClaiming(false);
      }
    },
    [contractAddress, provider, userAddress, refreshStats]
  );

  useEffect(() => {
    refreshStats();
    refreshLogs();
  }, [refreshStats, refreshLogs]);

  return {
    logs,
    stats,
    canSubmit,
    badgeStatus,
    isSubmitting,
    isDecrypting,
    isRefreshing,
    isClaiming,
    message,
    submitPickup,
    refreshLogs,
    refreshStats,
    decryptLogs,
    claimBadge,
  };
}

