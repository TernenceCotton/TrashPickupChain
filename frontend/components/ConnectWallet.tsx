"use client";

export function ConnectWallet({ onConnect }: { onConnect: () => void }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-md w-full text-center animate-fade-in">
        <div className="text-8xl mb-6 animate-bounce">🌱</div>
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          TrashPickupChain
        </h1>
        <p className="text-gray-600 mb-8 text-lg">
          Connect your wallet to start tracking your environmental actions
          with privacy-preserving encryption.
        </p>
        <button
          onClick={onConnect}
          className="w-full bg-gradient-to-r from-primary to-accent text-white py-4 px-6 rounded-2xl font-semibold text-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
        >
          Connect Wallet
        </button>
        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500 mb-4">Features:</p>
          <div className="grid grid-cols-2 gap-4 text-left">
            <div className="flex items-center space-x-2">
              <span>🔐</span>
              <span className="text-xs text-gray-600">Encrypted Data</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>📊</span>
              <span className="text-xs text-gray-600">Track Progress</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>🏅</span>
              <span className="text-xs text-gray-600">Earn Badges</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>🌍</span>
              <span className="text-xs text-gray-600">Global Impact</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
