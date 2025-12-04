"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from "recharts";
import { DecryptedLog, Log } from "@/hooks/useTrashPickup";

// Type guard to check if log is decrypted
function isDecryptedLog(log: Log): log is DecryptedLog {
  return "count" in log && "region" in log;
}

export function TrendChart({
  logs,
  isRefreshing,
  isDecrypting,
  onRefresh,
  onDecrypt,
}: {
  logs: Log[];
  isRefreshing: boolean;
  isDecrypting: boolean;
  onRefresh: () => void;
  onDecrypt: () => void;
}) {
  const isDecrypted = logs.length > 0 && logs.every(isDecryptedLog);
  const decryptedLogs = logs.filter(isDecryptedLog) as DecryptedLog[];

  const chartData = isDecrypted
    ? decryptedLogs
        .map((log) => ({
          date: new Date(Number(log.timestamp) * 1000).toLocaleDateString(),
          count: Number(log.count),
          region: Number(log.region),
        }))
        .reverse()
    : [];

  return (
    <div className="bg-white rounded-3xl shadow-xl p-6 border-2 border-primary/10">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-1">
            📈 Your Pickup Trend
          </h2>
          <p className="text-sm text-gray-600">
            Track your environmental impact over time
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onRefresh}
            disabled={isRefreshing}
            className="px-4 py-2 bg-primary/10 text-primary rounded-xl font-medium hover:bg-primary/20 transition-colors disabled:opacity-50 flex items-center space-x-2"
          >
            <span>🔄</span>
            <span>{isRefreshing ? "Refreshing..." : "Refresh"}</span>
          </button>
          <button
            onClick={onDecrypt}
            disabled={isDecrypting || logs.length === 0}
            className="px-4 py-2 bg-accent/10 text-accent rounded-xl font-medium hover:bg-accent/20 transition-colors disabled:opacity-50 flex items-center space-x-2"
          >
            <span>🔓</span>
            <span>{isDecrypting ? "Decrypting..." : "Decrypt"}</span>
          </button>
        </div>
      </div>

      {logs.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <div className="text-6xl mb-4">📊</div>
          <p className="text-lg">No pickup records yet</p>
          <p className="text-sm">Submit your first pickup to see your progress!</p>
        </div>
      ) : !isDecrypted ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🔐</div>
          <p className="text-lg text-gray-700 mb-2">Data is encrypted</p>
          <p className="text-sm text-gray-500 mb-4">
            Click "Decrypt" to view your encrypted pickup history
          </p>
          <button
            onClick={onDecrypt}
            disabled={isDecrypting}
            className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary-dark transition-colors disabled:opacity-50"
          >
            {isDecrypting ? "Decrypting..." : "Decrypt Now"}
          </button>
        </div>
      ) : (
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4CAF50" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#4CAF50" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis
                dataKey="date"
                stroke="#666"
                fontSize={12}
              />
              <YAxis
                stroke="#666"
                fontSize={12}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e0e0e0",
                  borderRadius: "12px",
                  boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                }}
              />
              <Legend />
              <Area
                type="monotone"
                dataKey="count"
                stroke="#4CAF50"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorCount)"
                name="Items Picked Up"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

