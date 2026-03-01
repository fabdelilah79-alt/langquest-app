import React from 'react';
import { useTranslation } from 'react-i18next';

export default function TimeSlider({
  value,
  onChange,
  options = [10, 15, 20, 30, 45, 60],
}) {
  const { t } = useTranslation();
  const currentIndex = options.indexOf(value);
  const percentage =
    options.length > 1
      ? (options.indexOf(value) / (options.length - 1)) * 100
      : 0;

  return (
    <div className="w-full">
      {/* Current value display */}
      <div className="text-center mb-6">
        <span className="text-5xl font-bold text-neon-green">{value}</span>
        <span className="text-lg text-white/60 ms-2">
          {t('onboarding.commitment.minutes', { count: value }).replace(
            `${value} `,
            ''
          )}
        </span>
      </div>

      {/* Slider track */}
      <div className="relative w-full px-2">
        <div className="relative h-2 bg-dark-700 rounded-full">
          {/* Filled portion */}
          <div
            className="absolute top-0 left-0 h-full bg-neon-green rounded-full transition-all duration-300 ease-out"
            style={{ width: `${percentage}%` }}
          />

          {/* Slider thumb */}
          <div
            className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-neon-green rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)] transition-all duration-300 ease-out cursor-pointer"
            style={{
              left: `${percentage}%`,
              transform: `translate(-50%, -50%)`,
            }}
          />
        </div>

        {/* Option markers */}
        <div className="flex justify-between mt-4">
          {options.map((option, index) => {
            const isActive = option === value;
            const isPast = index < currentIndex;

            return (
              <button
                key={option}
                onClick={() => onChange(option)}
                className={`flex flex-col items-center gap-1.5 transition-all duration-300 cursor-pointer group`}
              >
                {/* Marker dot */}
                <div
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'bg-neon-green scale-125 shadow-[0_0_6px_rgba(16,185,129,0.5)]'
                      : isPast
                        ? 'bg-neon-green/60'
                        : 'bg-dark-500 group-hover:bg-dark-400'
                  }`}
                />
                {/* Label */}
                <span
                  className={`text-xs font-medium transition-all duration-300 ${
                    isActive
                      ? 'text-neon-green'
                      : 'text-white/40 group-hover:text-white/60'
                  }`}
                >
                  {option}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
