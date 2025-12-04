"use client";

export function SubmissionAnimation() {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl p-12 text-center max-w-md mx-4 animate-scale-in">
        <div className="text-8xl mb-6 animate-bounce">🌱</div>
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Success!
        </h2>
        <p className="text-lg text-gray-600 mb-6">
          Your pickup has been recorded and encrypted on-chain
        </p>
        <div className="flex items-center justify-center space-x-2 text-primary">
          <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
          <div className="w-3 h-3 bg-primary rounded-full animate-pulse" style={{ animationDelay: "0.2s" }}></div>
          <div className="w-3 h-3 bg-primary rounded-full animate-pulse" style={{ animationDelay: "0.4s" }}></div>
        </div>
      </div>
    </div>
  );
}





