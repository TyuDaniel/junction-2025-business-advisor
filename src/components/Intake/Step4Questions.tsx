import { useState } from 'react';
import { useIntake } from '../../context/IntakeContext';
import type { Questions } from '../../types/intake';

interface Step4QuestionsProps {
  onNext: () => void;
  onBack: () => void;
}

export default function Step4Questions({ onNext, onBack }: Step4QuestionsProps) {
  const { intakeData, updateQuestions } = useIntake();
  
  const [formData, setFormData] = useState<Questions>(
    intakeData?.questions || {
      topQuestions: ['', '', ''],
      concerns: '',
      timeline: '3-12-months',
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateQuestions(formData);
    onNext();
  };

  const updateQuestion = (index: number, value: string) => {
    const newQuestions = [...formData.topQuestions];
    newQuestions[index] = value;
    setFormData({ ...formData, topQuestions: newQuestions });
  };

  const timelines = [
    { value: 'within-3-months', label: 'Within 3 months' },
    { value: '3-12-months', label: '3–12 months' },
    { value: 'more-than-year', label: 'More than a year' },
  ];

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Your questions & concerns</h2>
      <p className="text-gray-600 mb-8">
        Share what you'd like to discuss with your advisor.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            What are the 1–3 biggest questions you want to ask your advisor?
          </label>
          {[0, 1, 2].map((index) => (
            <div key={index} className="mb-4">
              <label className="block text-sm text-gray-600 mb-1">
                Question {index + 1}
              </label>
              <textarea
                value={formData.topQuestions[index] || ''}
                onChange={(e) => updateQuestion(index, e.target.value)}
                className="textarea-field"
                rows={2}
                placeholder={`Enter your question ${index + 1}...`}
              />
            </div>
          ))}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            What worries you the most about starting your business in Espoo?
          </label>
          <textarea
            value={formData.concerns}
            onChange={(e) => setFormData({ ...formData, concerns: e.target.value })}
            className="textarea-field"
            rows={4}
            placeholder="Share your concerns..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            When would you ideally want to start operating?
          </label>
          <div className="space-y-2">
            {timelines.map((timeline) => (
              <label key={timeline.value} className="flex items-center">
                <input
                  type="radio"
                  name="timeline"
                  value={timeline.value}
                  checked={formData.timeline === timeline.value}
                  onChange={(e) => setFormData({ ...formData, timeline: e.target.value as Questions['timeline'] })}
                  className="mr-2"
                />
                <span>{timeline.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex gap-4 pt-6">
          <button type="button" onClick={onBack} className="btn-secondary flex-1">
            Back
          </button>
          <button type="submit" className="btn-primary flex-1">
            Next
          </button>
        </div>
      </form>
    </div>
  );
}

