"use client";

export function StatsOverview({
  stats,
  canSubmit,
  fhevmStatus,
}: {
  stats: { totalSubs: bigint; streak: bigint; lastTime: bigint } | null;
  canSubmit: { canSubmit: boolean; timeRemaining: bigint } | null;
  fhevmStatus: string;
}) {
  const formatTime = (timestamp: bigint) => {
    if (timestamp === 0n) return "Never";
    const date = new Date(Number(timestamp) * 1000);
    return date.toLocaleDateString();
  };

  const formatTimeRemaining = (seconds: bigint) => {
    if (seconds === 0n) return "";
    const hours = Number(seconds) / 3600;
    const minutes = (Number(seconds) % 3600) / 60;
    if (hours >= 1) {
      return `${Math.floor(hours)}h ${Math.floor(minutes)}m`;
    }
    return `${Math.floor(minutes)}m`;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      {/* Total Submissions */}
      <div className="bg-white rounded-3xl shadow-xl p-6 border-l-4 border-primary hover:shadow-2xl transition-all duration-300 hover:scale-105">
        <div className="flex items-center justify-between mb-2">
          <div className="text-3xl">📦</div>
          <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
        </div>
        <div className="text-sm text-gray-600 mb-1">Total Submissions</div>
        <div className="text-3xl font-bold text-primary">
          {stats?.totalSubs.toString() || "0"}
        </div>
      </div>

      {/* Current Streak */}
      <div className="bg-white rounded-3xl shadow-xl p-6 border-l-4 border-accent hover:shadow-2xl transition-all duration-300 hover:scale-105">
        <div className="flex items-center justify-between mb-2">
          <div className="text-3xl">🔥</div>
          <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
        </div>
        <div className="text-sm text-gray-600 mb-1">Current Streak</div>
        <div className="text-3xl font-bold text-accent">
          {stats?.streak.toString() || "0"} days
        </div>
      </div>

      {/* Last Submission */}
      <div className="bg-white rounded-3xl shadow-xl p-6 border-l-4 border-secondary hover:shadow-2xl transition-all duration-300 hover:scale-105">
        <div className="flex items-center justify-between mb-2">
          <div className="text-3xl">⏰</div>
          <div className="w-3 h-3 bg-secondary rounded-full"></div>
        </div>
        <div className="text-sm text-gray-600 mb-1">Last Submission</div>
        <div className="text-lg font-bold text-gray-800">
          {stats ? formatTime(stats.lastTime) : "Never"}
        </div>
      </div>

      {/* Status */}
      <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl shadow-xl p-6 border-2 border-primary/20 hover:shadow-2xl transition-all duration-300">
        <div className="flex items-center justify-between mb-2">
          <div className="text-3xl">🔐</div>
          <div className={`w-3 h-3 rounded-full ${
            fhevmStatus === "ready" ? "bg-green-500 animate-pulse" : "bg-yellow-500"
          }`}></div>
        </div>
        <div className="text-sm text-gray-600 mb-1">FHEVM Status</div>
        <div className="text-lg font-bold text-gray-800 capitalize">
          {fhevmStatus}
        </div>
        {!canSubmit?.canSubmit && canSubmit?.timeRemaining && (
          <div className="text-xs text-gray-500 mt-2">
            Next in: {formatTimeRemaining(canSubmit.timeRemaining)}
          </div>
        )}
      </div>
    </div>
  );
}





