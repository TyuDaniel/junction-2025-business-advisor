import { useState } from 'react';
import { useIntake } from '../../context/IntakeContext';
import type { BusinessIdea } from '../../types/intake';

interface Step2BusinessIdeaProps {
  onNext: () => void;
  onBack: () => void;
}

export default function Step2BusinessIdea({ onNext, onBack }: Step2BusinessIdeaProps) {
  const { intakeData, updateBusinessIdea } = useIntake();
  
  const [formData, setFormData] = useState<BusinessIdea>(
    intakeData?.businessIdea || {
      description: '',
      businessType: 'solo-entrepreneur',
      legalForm: 'not-sure',
      stage: 'idea-only',
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.description.trim()) {
      alert('Please describe your business idea.');
      return;
    }
    updateBusinessIdea(formData);
    onNext();
  };

  const businessTypes = [
    { value: 'solo-entrepreneur', label: 'Solo entrepreneur / freelancer' },
    { value: 'technology-startup', label: 'Technology startup' },
    { value: 'local-service', label: 'Local service (e.g. restaurant, salon)' },
    { value: 'online-shop', label: 'Online shop' },
    { value: 'consulting', label: 'Consulting' },
    { value: 'other', label: 'Other' },
  ];

  const legalForms = [
    { value: 'not-sure', label: 'Not sure' },
    { value: 'toiminimi', label: 'Toiminimi (light entrepreneur / sole trader)' },
    { value: 'osakeyhtio', label: 'Osakeyhtiö (limited company)' },
    { value: 'other-complex', label: 'Other / I know but it\'s complex' },
  ];

  const stages = [
    { value: 'idea-only', label: 'Idea only' },
    { value: 'planning', label: 'Planning' },
    { value: 'almost-ready', label: 'Almost ready to register' },
    { value: 'already-registered', label: 'Already registered but need help growing' },
  ];

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-white mb-2">Your business idea</h2>
      <p className="text-gray-300 mb-8">
        Tell us about your business concept so we can tailor your roadmap.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            What is the name of your idea or company? (optional)
          </label>
          <input
            type="text"
            value={formData.name || ''}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="input-field"
            placeholder="Enter business name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            In one or two sentences, describe your business idea.
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="textarea-field"
            rows={4}
            placeholder="E.g., I want to start a consulting business helping international companies navigate Finnish regulations..."
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Which best describes your business type?
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {businessTypes.map((type) => (
              <label
                key={type.value}
                className={`card cursor-pointer transition-all ${
                  formData.businessType === type.value
                    ? 'border-primary-500 bg-primary-900/30'
                    : 'hover:border-gray-500 border-gray-700'
                }`}
              >
                <input
                  type="radio"
                  name="businessType"
                  value={type.value}
                  checked={formData.businessType === type.value}
                  onChange={(e) => setFormData({ ...formData, businessType: e.target.value as BusinessIdea['businessType'] })}
                  className="mr-2"
                />
                <span className="text-white">{type.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Do you already know your legal company form in Finland?
          </label>
          <div className="space-y-2">
            {legalForms.map((form) => (
              <label key={form.value} className="flex items-center">
                <input
                  type="radio"
                  name="legalForm"
                  value={form.value}
                  checked={formData.legalForm === form.value}
                  onChange={(e) => setFormData({ ...formData, legalForm: e.target.value as BusinessIdea['legalForm'] })}
                  className="mr-2"
                />
                <span className="text-gray-300">{form.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            What stage are you at?
          </label>
          <div className="space-y-2">
            {stages.map((stage) => (
              <label key={stage.value} className="flex items-center">
                <input
                  type="radio"
                  name="stage"
                  value={stage.value}
                  checked={formData.stage === stage.value}
                  onChange={(e) => setFormData({ ...formData, stage: e.target.value as BusinessIdea['stage'] })}
                  className="mr-2"
                />
                <span className="text-gray-300">{stage.label}</span>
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

