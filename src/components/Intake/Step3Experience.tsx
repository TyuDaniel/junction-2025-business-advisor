import { useState } from 'react';
import { useIntake } from '../../context/IntakeContext';
import type { Experience, Topic } from '../../types/intake';

interface Step3ExperienceProps {
  onNext: () => void;
  onBack: () => void;
}

export default function Step3Experience({ onNext, onBack }: Step3ExperienceProps) {
  const { intakeData, updateExperience } = useIntake();
  
  const [formData, setFormData] = useState<Experience>(
    intakeData?.experience || {
      knowledgeLevel: 'nothing',
      selectedTopics: [],
      businessPlanStatus: 'no',
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateExperience(formData);
    onNext();
  };

  const topics: { value: Topic; label: string }[] = [
    { value: 'business-registration', label: 'Business registration' },
    { value: 'taxation', label: 'Taxation' },
    { value: 'funding', label: 'Funding / grants / loans' },
    { value: 'banking', label: 'Banking & opening a business account' },
    { value: 'residence-permits', label: 'Residence permits related to entrepreneurship' },
    { value: 'hiring', label: 'Hiring employees' },
    { value: 'business-culture', label: 'Business culture in Finland' },
    { value: 'something-else', label: 'Something else' },
  ];

  const knowledgeLevels = [
    { value: 'nothing', label: 'I know nothing' },
    { value: 'basic', label: 'Basic understanding' },
    { value: 'comfortable', label: 'Comfortable' },
    { value: 'experienced', label: 'Very experienced' },
  ];

  const toggleTopic = (topic: Topic) => {
    setFormData({
      ...formData,
      selectedTopics: formData.selectedTopics.includes(topic)
        ? formData.selectedTopics.filter((t) => t !== topic)
        : [...formData.selectedTopics, topic],
    });
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-white mb-2">Experience & knowledge level</h2>
      <p className="text-gray-300 mb-8">
        Help us adapt the depth of explanations and roadmap complexity to your needs.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            How familiar are you with Finnish business procedures?
          </label>
          <div className="space-y-2">
            {knowledgeLevels.map((level) => (
              <label key={level.value} className="flex items-center">
                <input
                  type="radio"
                  name="knowledgeLevel"
                  value={level.value}
                  checked={formData.knowledgeLevel === level.value}
                  onChange={(e) => setFormData({ ...formData, knowledgeLevel: e.target.value as Experience['knowledgeLevel'] })}
                  className="mr-2"
                />
                <span>{level.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Which topics do you want help with? (Select all that apply)
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {topics.map((topic) => (
              <label
                key={topic.value}
                className={`card cursor-pointer transition-all ${
                  formData.selectedTopics.includes(topic.value)
                    ? 'border-primary-500 bg-primary-900/30'
                    : 'hover:border-gray-500 border-gray-700'
                }`}
              >
                <input
                  type="checkbox"
                  checked={formData.selectedTopics.includes(topic.value)}
                  onChange={() => toggleTopic(topic.value)}
                  className="mr-2"
                />
                <span className="text-white">{topic.label}</span>
              </label>
            ))}
          </div>
          {formData.selectedTopics.includes('something-else') && (
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Please specify
              </label>
              <input
                type="text"
                value={formData.otherTopic || ''}
                onChange={(e) => setFormData({ ...formData, otherTopic: e.target.value })}
                className="input-field"
                placeholder="Enter your topic"
              />
            </div>
          )}
          {formData.selectedTopics.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {formData.selectedTopics
                .filter((t) => t !== 'something-else')
                .map((topic) => (
                  <span
                    key={topic}
                    className="px-3 py-1 bg-primary-600 text-white rounded-full text-sm"
                  >
                    {topics.find((t) => t.value === topic)?.label}
                  </span>
                ))}
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Have you already written a business plan?
          </label>
          <div className="space-y-2">
            {([
              { value: 'no', label: 'No' },
              { value: 'started', label: "I've started" },
              { value: 'ready', label: "Yes, it's ready" },
            ] as const).map((option) => (
              <label key={option.value} className="flex items-center">
                <input
                  type="radio"
                  name="businessPlanStatus"
                  value={option.value}
                  checked={formData.businessPlanStatus === option.value}
                  onChange={(e) => setFormData({ ...formData, businessPlanStatus: e.target.value as Experience['businessPlanStatus'] })}
                  className="mr-2"
                />
                <span className="text-gray-300">{option.label}</span>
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

