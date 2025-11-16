import { useLanguage } from '../../context/LanguageContext';

interface ProgressStepperProps {
  currentStep: number;
  totalSteps?: number;
}

export default function ProgressStepper({ currentStep }: ProgressStepperProps) {
  const { t } = useLanguage();
  
  const steps = [
    t('intake.step1.title'),
    t('intake.step2.title'),
    t('intake.step3.title'),
    t('intake.step4.title'),
    t('intake.step5.title'),
  ];

  return (
    <div className="mb-8">
      {/* Desktop horizontal stepper */}
      <div className="hidden md:flex items-center justify-between mb-4">
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isActive = stepNumber === currentStep;
          const isCompleted = stepNumber < currentStep;
          
          return (
            <div key={index} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                    isActive
                      ? 'bg-primary-600 text-white'
                      : isCompleted
                      ? 'bg-primary-700 text-white'
                      : 'bg-gray-700 text-gray-300'
                  }`}
                >
                  {isCompleted ? (
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ) : (
                    stepNumber
                  )}
                </div>
                <span
                  className={`mt-2 text-xs sm:text-sm text-center ${
                    isActive ? 'font-semibold text-primary-400' : 'text-gray-400'
                  }`}
                >
                  {step}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`h-1 flex-1 mx-2 ${
                    isCompleted ? 'bg-primary-600' : 'bg-gray-700'
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
      
      {/* Mobile vertical stepper */}
      <div className="md:hidden space-y-4 mb-4">
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isActive = stepNumber === currentStep;
          const isCompleted = stepNumber < currentStep;
          
          return (
            <div key={index} className="flex items-center gap-3">
              <div
                className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                    isActive
                      ? 'bg-primary-600 text-white'
                      : isCompleted
                      ? 'bg-primary-700 text-white'
                      : 'bg-gray-700 text-gray-300'
                }`}
              >
                {isCompleted ? (
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  stepNumber
                )}
              </div>
              <span
                  className={`text-sm ${
                    isActive ? 'font-semibold text-primary-400' : 'text-gray-400'
                  }`}
              >
                {step}
              </span>
            </div>
          );
        })}
      </div>
      
      <div className="text-center text-sm text-gray-400">
        {t('intake.estimatedTime')}
      </div>
    </div>
  );
}

