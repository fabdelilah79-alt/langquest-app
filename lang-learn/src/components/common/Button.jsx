import React from 'react';

const variantClasses = {
  primary:
    'bg-neon-green text-dark-900 hover:brightness-110 hover:shadow-lg hover:shadow-neon-green/25 active:brightness-90',
  secondary:
    'bg-dark-700 border border-neon-green/30 text-white hover:bg-dark-600 hover:border-neon-green/50 active:bg-dark-700',
  ghost:
    'bg-transparent text-white/70 hover:text-white hover:bg-white/5 active:bg-white/10',
  danger:
    'bg-neon-red/20 text-neon-red hover:bg-neon-red/30 active:bg-neon-red/40',
};

const sizeClasses = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3',
  lg: 'px-8 py-4 text-lg',
};

export default function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'lg',
  disabled = false,
  className = '',
  glow = false,
  icon,
  ...rest
}) {
  const base =
    'rounded-xl font-bold transition-all duration-300 inline-flex items-center justify-center cursor-pointer select-none';
  const disabledClass = disabled
    ? 'opacity-50 cursor-not-allowed pointer-events-none'
    : '';
  const glowClass = glow ? 'animate-glow-pulse' : '';

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variantClasses[variant] || variantClasses.primary} ${sizeClasses[size] || sizeClasses.lg} ${disabledClass} ${glowClass} ${className}`}
      {...rest}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {icon && children ? <span className="w-2" /> : null}
      {children}
    </button>
  );
}
