"use client";

export function StatsCard({
  stats,
  fhevmStatus,
  fhevmError,
}: {
  stats: { totalSubs: bigint; streak: bigint; lastTime: bigint } | null;
  fhevmStatus: string;
  fhevmError: Error | undefined;
}) {
  const formatTime = (timestamp: bigint) => {
    if (timestamp === 0n) return "Never";
    const date = new Date(Number(timestamp) * 1000);
    return date.toLocaleString();
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Stats</h2>

      <div className="space-y-4">
        <div className="bg-primary-light/20 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Total Submissions</div>
          <div className="text-3xl font-bold text-primary">
            {stats?.totalSubs.toString() || "0"}
          </div>
        </div>

        <div className="bg-accent/20 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Current Streak</div>
          <div className="text-3xl font-bold text-accent">
            {stats?.streak.toString() || "0"} days
          </div>
        </div>

        <div className="bg-secondary/20 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Last Submission</div>
          <div className="text-sm font-medium text-gray-800">
            {stats ? formatTime(stats.lastTime) : "Never"}
          </div>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="text-xs text-gray-500">
          <div>FHEVM Status: {fhevmStatus}</div>
          {fhevmError && (
            <div className="text-red-600 mt-1">{fhevmError.message}</div>
          )}
        </div>
      </div>
    </div>
  );
}





