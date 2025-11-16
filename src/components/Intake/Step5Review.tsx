import { useIntake } from '../../context/IntakeContext';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

type Step5ReviewProps = {
  onBack: () => void;
  onEditStep: (step: number) => void;
};

export default function Step5Review({ onBack, onEditStep }: Step5ReviewProps) {
  const { intakeData } = useIntake();
  const navigate = useNavigate();
  const [isGenerating, setIsGenerating] = useState(false);

  if (!intakeData) {
    return <div>No data to review. Please start over.</div>;
  }

  const handleGenerate = () => {
    setIsGenerating(true);
    // Simulate AI generation delay (8-12 seconds for realistic processing time)
    const loadingTime = Math.floor(Math.random() * 4000) + 8000; // Random between 8000-12000ms
    setTimeout(() => {
      navigate('/results');
    }, loadingTime);
  };

  const formatValue = (value: string | boolean | string[] | undefined | null): string => {
    if (typeof value === 'boolean') return value ? 'Yes' : 'No';
    if (typeof value === 'string') {
      if (value.includes('-')) {
        return value.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
      }
      return value;
    }
    if (Array.isArray(value)) {
      return value.length > 0 ? value.join(', ') : 'None';
    }
    return String(value || 'Not provided');
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-white mb-2">Review & submit</h2>
      <p className="text-gray-300 mb-8">
        Please review your information before generating your personalized plan.
      </p>

      {isGenerating ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mb-4"></div>
          <p className="text-lg text-gray-300">Creating your personalized Espoo startup roadmap...</p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="card">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-white">About you</h3>
              <button
                onClick={() => onEditStep(1)}
                className="text-sm text-primary-400 hover:text-primary-300"
              >
                Edit
              </button>
            </div>
            <div className="space-y-2 text-sm text-gray-300">
              <p><strong>In Finland:</strong> {formatValue(intakeData.aboutYou.inFinland)}</p>
              <p><strong>In Espoo:</strong> {formatValue(intakeData.aboutYou.inEspoo)}</p>
              <p><strong>Background:</strong> {formatValue(intakeData.aboutYou.immigrantBackground)}</p>
              {intakeData.aboutYou.countryOfOrigin && (
                <p><strong>Country of origin:</strong> {intakeData.aboutYou.countryOfOrigin}</p>
              )}
              <p><strong>Preferred language:</strong> {intakeData.aboutYou.preferredLanguage}</p>
              <p><strong>Previous experience:</strong> {formatValue(intakeData.aboutYou.previousExperience)}</p>
              <p><strong>Residence permit question:</strong> {formatValue(intakeData.aboutYou.residencePermitQuestion)}</p>
            </div>
          </div>

          <div className="card">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-white">Business idea</h3>
              <button
                onClick={() => onEditStep(2)}
                className="text-sm text-primary-400 hover:text-primary-300"
              >
                Edit
              </button>
            </div>
            <div className="space-y-2 text-sm text-gray-300">
              {intakeData.businessIdea.name && (
                <p><strong>Name:</strong> {intakeData.businessIdea.name}</p>
              )}
              <p><strong>Description:</strong> {intakeData.businessIdea.description}</p>
              <p><strong>Business type:</strong> {formatValue(intakeData.businessIdea.businessType)}</p>
              <p><strong>Legal form:</strong> {formatValue(intakeData.businessIdea.legalForm)}</p>
              <p><strong>Stage:</strong> {formatValue(intakeData.businessIdea.stage)}</p>
            </div>
          </div>

          <div className="card">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-white">Experience & topics</h3>
              <button
                onClick={() => onEditStep(3)}
                className="text-sm text-primary-400 hover:text-primary-300"
              >
                Edit
              </button>
            </div>
            <div className="space-y-2 text-sm text-gray-300">
              <p><strong>Knowledge level:</strong> {formatValue(intakeData.experience.knowledgeLevel)}</p>
              <p><strong>Selected topics:</strong> {intakeData.experience.selectedTopics.length > 0 ? intakeData.experience.selectedTopics.join(', ') : 'None'}</p>
              <p><strong>Business plan:</strong> {formatValue(intakeData.experience.businessPlanStatus)}</p>
            </div>
          </div>

          <div className="card">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-white">Key questions</h3>
              <button
                onClick={() => onEditStep(4)}
                className="text-sm text-primary-400 hover:text-primary-300"
              >
                Edit
              </button>
            </div>
            <div className="space-y-2 text-sm text-gray-300">
              {intakeData.questions.topQuestions.filter(q => q.trim()).map((q, i) => (
                <p key={i}><strong>Question {i + 1}:</strong> {q}</p>
              ))}
              {intakeData.questions.concerns && (
                <p><strong>Concerns:</strong> {intakeData.questions.concerns}</p>
              )}
              <p><strong>Timeline:</strong> {formatValue(intakeData.questions.timeline)}</p>
            </div>
          </div>

          <div className="flex gap-4 pt-6">
            <button type="button" onClick={onBack} className="btn-secondary flex-1">
              Back
            </button>
            <button type="button" onClick={handleGenerate} className="btn-primary flex-1">
              Generate my plan
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

