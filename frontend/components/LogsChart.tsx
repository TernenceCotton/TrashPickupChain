"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { DecryptedLog, Log } from "@/hooks/useTrashPickup";

// Type guard to check if log is decrypted
function isDecryptedLog(log: Log): log is DecryptedLog {
  return "count" in log && "region" in log;
}

export function LogsChart({ logs }: { logs: Log[] }) {
  if (logs.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        No pickup records yet. Submit your first pickup to see your progress!
      </div>
    );
  }

  const isDecrypted = logs.every(isDecryptedLog);
  const decryptedLogs = logs.filter(isDecryptedLog) as DecryptedLog[];

  if (!isDecrypted) {
    return (
      <div className="text-center py-12 text-gray-500">
        Click "Decrypt" to view your encrypted pickup history.
      </div>
    );
  }

  const chartData = decryptedLogs
    .map((log) => ({
      date: new Date(Number(log.timestamp) * 1000).toLocaleDateString(),
      count: Number(log.count),
      region: Number(log.region),
    }))
    .reverse();

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="count"
            stroke="#4CAF50"
            strokeWidth={2}
            name="Items Picked Up"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

