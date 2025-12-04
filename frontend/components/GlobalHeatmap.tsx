"use client";

export function GlobalHeatmap() {
  // Mock data for heatmap visualization
  const regions = [
    { name: "Beijing", count: 1250, color: "bg-green-500" },
    { name: "Shanghai", count: 980, color: "bg-green-400" },
    { name: "Guangzhou", count: 750, color: "bg-yellow-400" },
    { name: "Shenzhen", count: 650, color: "bg-yellow-300" },
    { name: "Hangzhou", count: 420, color: "bg-orange-300" },
  ];

  const maxCount = Math.max(...regions.map((r) => r.count));

  return (
    <div className="bg-white rounded-3xl shadow-xl p-6 border-2 border-primary/10">
      <h3 className="text-xl font-bold text-gray-800 mb-4">
        🌍 Global Heatmap
      </h3>
      <p className="text-sm text-gray-600 mb-6">
        Anonymous regional contribution statistics
      </p>
      <div className="space-y-4">
        {regions.map((region, index) => {
          const percentage = (region.count / maxCount) * 100;
          return (
            <div key={index} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">
                  {region.name}
                </span>
                <span className="text-sm font-bold text-primary">
                  {region.count.toLocaleString()}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-500`}
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-center justify-center space-x-2 text-xs text-gray-500">
          <div className="w-3 h-3 bg-primary rounded"></div>
          <span>Encrypted & Anonymous</span>
        </div>
      </div>
    </div>
  );
}





