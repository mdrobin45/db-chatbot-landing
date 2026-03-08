"use client";

export default function BackgroundAnimations() {
  return (
    <div className="fixed inset-0 -z-0 overflow-hidden pointer-events-none">
      {/* Animated Grid SVG */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.08]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Floating Circles */}
      <svg className="absolute w-full h-full">
        <defs>
          <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#6366f1', stopOpacity: 0.2 }} />
            <stop offset="100%" style={{ stopColor: '#0ea5e9', stopOpacity: 0 }} />
          </linearGradient>
        </defs>
        
        <circle cx="10%" cy="20%" r="50" fill="url(#grad1)" className="animate-pulse">
          <animate attributeName="cy" values="20%;25%;20%" dur="10s" repeatCount="indefinite" />
        </circle>
        
        <circle cx="85%" cy="15%" r="80" fill="url(#grad1)" className="opacity-50">
          <animate attributeName="cx" values="85%;80%;85%" dur="15s" repeatCount="indefinite" />
          <animate attributeName="cy" values="15%;20%;15%" dur="12s" repeatCount="indefinite" />
        </circle>

        <circle cx="50%" cy="85%" r="120" fill="url(#grad1)" className="opacity-30">
          <animate attributeName="r" values="120;140;120" dur="8s" repeatCount="indefinite" />
        </circle>
      </svg>

      {/* Moving Lines / Particles effect */}
      <div className="absolute inset-0">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent h-[1px] w-full"
            style={{
              top: `${20 + i * 15}%`,
              left: '-100%',
              animation: `slide ${10 + i * 2}s linear infinite`,
              animationDelay: `${i * 1.5}s`
            }}
          ></div>
        ))}
      </div>

      <style jsx>{`
        @keyframes slide {
          from { left: -100%; opacity: 0; }
          50% { opacity: 1; }
          to { left: 100%; opacity: 0; }
        }
      `}</style>
    </div>
  );
}
