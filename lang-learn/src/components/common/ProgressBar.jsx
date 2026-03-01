import React from 'react';

const colorClasses = {
  green: 'bg-neon-green',
  blue: 'bg-neon-blue',
  purple: 'bg-neon-purple',
  orange: 'bg-neon-orange',
};

const glowShadows = {
  green: 'shadow-[0_0_8px_rgba(16,185,129,0.4)]',
  blue: 'shadow-[0_0_8px_rgba(59,130,246,0.4)]',
  purple: 'shadow-[0_0_8px_rgba(139,92,246,0.4)]',
  orange: 'shadow-[0_0_8px_rgba(245,158,11,0.4)]',
};

export default function ProgressBar({
  value = 0,
  max = 100,
  color = 'green',
  height = 'h-3',
  showLabel = false,
  animated = false,
}) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  const barColor = colorClasses[color] || colorClasses.green;
  const barGlow = glowShadows[color] || glowShadows.green;
  const animatedClass = animated ? 'transition-all duration-500 ease-out' : '';

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex justify-end mb-1">
          <span className="text-sm font-semibold text-white/80">
            {Math.round(percentage)}%
          </span>
        </div>
      )}
      <div className={`w-full bg-dark-700 rounded-full ${height} overflow-hidden`}>
        <div
          className={`${height} rounded-full ${barColor} ${barGlow} ${animatedClass}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
