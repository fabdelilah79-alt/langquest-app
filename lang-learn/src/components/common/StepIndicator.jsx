import React from 'react';
import { useTranslation } from 'react-i18next';

export default function StepIndicator({ currentStep, totalSteps }) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center gap-3">
      <span className="text-sm font-medium text-white/60">
        {t('onboarding.step', { current: currentStep, total: totalSteps })}
      </span>
      <div className="flex items-center gap-2">
        {Array.from({ length: totalSteps }, (_, i) => {
          const step = i + 1;
          const isActive = step === currentStep;
          const isCompleted = step < currentStep;

          let dotClass = 'w-2.5 h-2.5 rounded-full transition-all duration-300';

          if (isActive) {
            dotClass += ' bg-neon-green scale-125 shadow-[0_0_6px_rgba(16,185,129,0.5)]';
          } else if (isCompleted) {
            dotClass += ' bg-neon-green';
          } else {
            dotClass += ' bg-dark-500';
          }

          return <div key={step} className={dotClass} />;
        })}
      </div>
    </div>
  );
}
