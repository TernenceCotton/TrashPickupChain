"use client";

export function StreakProgress({ streak }: { streak: number }) {
  const milestones = [7, 30, 100];
  const currentMilestone = milestones.find((m) => streak < m) || 100;
  const progress = (streak / currentMilestone) * 100;

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 border-2 border-primary/10">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          🔥 Your Streak
        </h2>
        <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-2">
          {streak} days
        </div>
        <p className="text-gray-600">
          Keep it up! You're making a difference every day.
        </p>
      </div>

      <div className="space-y-4">
        {/* Progress Bar */}
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">Progress to next milestone</span>
            <span className="font-bold text-gray-800">
              {streak}/{currentMilestone} days
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-6 overflow-hidden shadow-inner">
            <div
              className="h-full bg-gradient-to-r from-primary via-accent to-primary rounded-full transition-all duration-500 relative overflow-hidden"
              style={{ width: `${Math.min(progress, 100)}%` }}
            >
              <div className="absolute inset-0 bg-white/20 animate-shimmer"></div>
            </div>
          </div>
        </div>

        {/* Milestones */}
        <div className="flex justify-between items-center pt-4">
          {milestones.map((milestone, index) => (
            <div
              key={milestone}
              className={`flex flex-col items-center ${
                streak >= milestone ? "opacity-100" : "opacity-40"
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full mb-2 ${
                  streak >= milestone
                    ? "bg-primary animate-pulse"
                    : "bg-gray-300"
                }`}
              ></div>
              <span className="text-xs font-medium text-gray-600">
                {milestone}d
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}





