import React from 'react';

const neonBorderClasses = {
  green: 'neon-border-green',
  blue: 'neon-border-blue',
  purple: 'neon-border-purple',
};

const neonGlowClasses = {
  green: 'neon-glow-green',
  blue: 'neon-glow-blue',
  purple: 'neon-glow-purple',
};

const ringClasses = {
  green: 'ring-2 ring-neon-green/60',
  blue: 'ring-2 ring-neon-blue/60',
  purple: 'ring-2 ring-neon-purple/60',
};

export default function Card({
  children,
  className = '',
  neonColor = 'green',
  selected = false,
  onClick,
  hoverable = false,
}) {
  const borderClass = neonBorderClasses[neonColor] || neonBorderClasses.green;
  const selectedClass = selected
    ? `${neonGlowClasses[neonColor] || neonGlowClasses.green} ${ringClasses[neonColor] || ringClasses.green}`
    : '';
  const hoverableClass = hoverable
    ? 'hover:scale-[1.02] hover:shadow-lg transition-all duration-300 cursor-pointer'
    : '';
  const clickableClass = onClick ? 'cursor-pointer' : '';

  return (
    <div
      onClick={onClick}
      className={`glass-card ${borderClass} p-6 rounded-2xl ${selectedClass} ${hoverableClass} ${clickableClass} ${className}`}
    >
      {children}
    </div>
  );
}
