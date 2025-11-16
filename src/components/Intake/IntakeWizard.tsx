import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProgressStepper from './ProgressStepper';
import Step1AboutYou from './Step1AboutYou';
import Step2BusinessIdea from './Step2BusinessIdea';
import Step3Experience from './Step3Experience';
import Step4Questions from './Step4Questions';
import Step5Review from './Step5Review';

export default function IntakeWizard() {
  const [currentStep, setCurrentStep] = useState(1);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      navigate('/');
    }
  };

  const handleEditStep = (step: number) => {
    setCurrentStep(step);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1AboutYou onNext={handleNext} onBack={currentStep > 1 ? handleBack : undefined} />;
      case 2:
        return <Step2BusinessIdea onNext={handleNext} onBack={handleBack} />;
      case 3:
        return <Step3Experience onNext={handleNext} onBack={handleBack} />;
      case 4:
        return <Step4Questions onNext={handleNext} onBack={handleBack} />;
      case 5:
        return <Step5Review onBack={handleBack} onEditStep={handleEditStep} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ProgressStepper currentStep={currentStep} totalSteps={5} />
        <div className="bg-gray-800 rounded-lg shadow-sm border border-gray-700 p-6 sm:p-8">
          {renderStep()}
        </div>
      </div>
    </div>
  );
};

