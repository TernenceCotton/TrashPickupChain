"use client";

import { ethers } from "ethers";
import { useCallback, useEffect, useRef, useState } from "react";

export function useMetaMask() {
  const [provider, setProvider] = useState<ethers.Eip1193Provider | undefined>(
    undefined
  );
  const [accounts, setAccounts] = useState<string[]>([]);
  const [chainId, setChainId] = useState<number | undefined>(undefined);
  const [isConnected, setIsConnected] = useState(false);

  const connect = useCallback(async () => {
    if (typeof window === "undefined" || !window.ethereum) {
      alert("Please install MetaMask!");
      return;
    }

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await provider.send("eth_requestAccounts", []);
      const network = await provider.getNetwork();

      setProvider(window.ethereum);
      setAccounts(accounts);
      setChainId(Number(network.chainId));
      setIsConnected(accounts.length > 0);
    } catch (error) {
      console.error("Failed to connect:", error);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !window.ethereum) {
      return;
    }

    const provider = new ethers.BrowserProvider(window.ethereum);

    const checkConnection = async () => {
      try {
        const accounts = await provider.send("eth_accounts", []);
        const network = await provider.getNetwork();

        if (accounts.length > 0) {
          setProvider(window.ethereum);
          setAccounts(accounts);
          setChainId(Number(network.chainId));
          setIsConnected(true);
        }
      } catch (error) {
        console.error("Failed to check connection:", error);
      }
    };

    checkConnection();

    const handleAccountsChanged = (accounts: string[]) => {
      setAccounts(accounts);
      setIsConnected(accounts.length > 0);
      if (accounts.length === 0) {
        setProvider(undefined);
        setChainId(undefined);
      }
    };

    const handleChainChanged = (chainId: string) => {
      setChainId(Number.parseInt(chainId, 16));
    };

    window.ethereum.on("accountsChanged", handleAccountsChanged);
    window.ethereum.on("chainChanged", handleChainChanged);

    return () => {
      window.ethereum?.removeListener("accountsChanged", handleAccountsChanged);
      window.ethereum?.removeListener("chainChanged", handleChainChanged);
    };
  }, []);

  const getSigner = useCallback(async () => {
    if (!provider) return undefined;
    const ethersProvider = new ethers.BrowserProvider(provider);
    return await ethersProvider.getSigner();
  }, [provider]);

  const getReadonlyProvider = useCallback(() => {
    if (!provider) return undefined;
    return new ethers.BrowserProvider(provider);
  }, [provider]);

  return {
    provider,
    accounts,
    chainId,
    isConnected,
    connect,
    getSigner,
    getReadonlyProvider,
  };
}

declare global {
  interface Window {
    ethereum?: ethers.Eip1193Provider & {
      on: (event: string, handler: (...args: any[]) => void) => void;
      removeListener: (event: string, handler: (...args: any[]) => void) => void;
    };
  }
}





