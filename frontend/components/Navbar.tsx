"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMetaMask } from "@/hooks/useMetaMask";

export function Navbar() {
  const pathname = usePathname();
  const { accounts, isConnected, connect } = useMetaMask();

  const navItems = [
    { href: "/", label: "Dashboard", icon: "📊" },
    { href: "/pickup", label: "Pick Up", icon: "🌱" },
    { href: "/achievements", label: "Achievements", icon: "🏅" },
  ];

  return (
    <nav className="bg-white/95 backdrop-blur-sm shadow-lg sticky top-0 z-50 border-b border-primary/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="text-3xl group-hover:scale-110 transition-transform">
              🌱
            </div>
            <div>
              <div className="text-xl font-bold text-primary">TrashPickupChain</div>
              <div className="text-xs text-gray-500">Privacy-preserving action</div>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 ${
                    isActive
                      ? "bg-primary text-white shadow-md"
                      : "text-gray-700 hover:bg-primary/10 hover:text-primary"
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Wallet Connection */}
          <div className="flex items-center space-x-4">
            {isConnected ? (
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-mono text-gray-600">
                  {accounts[0]?.slice(0, 6)}...{accounts[0]?.slice(-4)}
                </span>
              </div>
            ) : (
              <button
                onClick={connect}
                className="px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors shadow-md hover:shadow-lg"
              >
                Connect Wallet
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}





