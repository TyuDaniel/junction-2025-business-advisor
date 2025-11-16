import { useState } from 'react';
import { useIntake } from '../../context/IntakeContext';
import { useLanguage } from '../../context/LanguageContext';
import type { AboutYou } from '../../types/intake';

interface Step1AboutYouProps {
  onNext: () => void;
  onBack?: () => void;
}

export default function Step1AboutYou({ onNext, onBack }: Step1AboutYouProps) {
  const { intakeData, updateAboutYou } = useIntake();
  
  const [formData, setFormData] = useState<AboutYou>(
    intakeData?.aboutYou || {
      inFinland: false,
      inEspoo: 'no',
      immigrantBackground: 'prefer-not-to-say',
      preferredLanguage: 'English',
      previousExperience: 'first-time',
      residencePermitQuestion: false,
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateAboutYou(formData);
    onNext();
  };

  const { t } = useLanguage();

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-white mb-2">{t('intake.step1.title')}</h2>
      <p className="text-gray-300 mb-8">
        {t('intake.step1.desc')}
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Are you currently in Finland?
          </label>
          <div className="flex gap-4">
            <label className="flex items-center">
              <input
                type="radio"
                name="inFinland"
                checked={formData.inFinland === true}
                onChange={() => setFormData({ ...formData, inFinland: true })}
                className="mr-2"
              />
              <span className="text-gray-300">Yes</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="inFinland"
                checked={formData.inFinland === false}
                onChange={() => setFormData({ ...formData, inFinland: false })}
                className="mr-2"
              />
              <span className="text-gray-300">No</span>
            </label>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Do you currently live in Espoo?
          </label>
          <div className="flex flex-wrap gap-4">
            {(['yes', 'no', 'planning'] as const).map((option) => (
              <label key={option} className="flex items-center">
                <input
                  type="radio"
                  name="inEspoo"
                  checked={formData.inEspoo === option}
                  onChange={() => setFormData({ ...formData, inEspoo: option })}
                  className="mr-2"
                />
                <span className="capitalize">
                  {option === 'planning' ? 'Not yet but planning to' : option === 'yes' ? 'Yes' : 'No'}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Do you have an immigrant / international background?
          </label>
          <p className="text-sm text-gray-500 mb-3">
            This helps us provide relevant information about residence permits and local procedures.
          </p>
          <div className="flex flex-wrap gap-4">
            {(['yes', 'no', 'prefer-not-to-say'] as const).map((option) => (
              <label key={option} className="flex items-center">
                <input
                  type="radio"
                  name="immigrantBackground"
                  checked={formData.immigrantBackground === option}
                  onChange={() => setFormData({ ...formData, immigrantBackground: option })}
                  className="mr-2"
                />
                <span className="capitalize">
                  {option === 'prefer-not-to-say' ? 'Prefer not to say' : option === 'yes' ? 'Yes' : 'No'}
                </span>
              </label>
            ))}
          </div>
          {formData.immigrantBackground === 'yes' && (
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Country of origin (optional)
              </label>
              <input
                type="text"
                value={formData.countryOfOrigin || ''}
                onChange={(e) => setFormData({ ...formData, countryOfOrigin: e.target.value })}
                className="input-field"
                placeholder="Enter your country"
              />
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            What is your preferred language?
          </label>
          <select
            value={formData.preferredLanguage}
            onChange={(e) => setFormData({ ...formData, preferredLanguage: e.target.value })}
            className="input-field"
          >
            <option>English</option>
            <option>Finnish</option>
            <option>Swedish</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Have you started a company before?
          </label>
          <div className="space-y-2">
            {([
              { value: 'first-time', label: 'No, this is my first time' },
              { value: 'once', label: 'Yes, once' },
              { value: 'multiple', label: 'Yes, multiple times' },
            ] as const).map((option) => (
              <label key={option.value} className="flex items-center">
                <input
                  type="radio"
                  name="previousExperience"
                  checked={formData.previousExperience === option.value}
                  onChange={() => setFormData({ ...formData, previousExperience: option.value })}
                  className="mr-2"
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Do you already have a residence permit question related to business?
          </label>
          <div className="flex gap-4">
            <label className="flex items-center">
              <input
                type="radio"
                name="residencePermitQuestion"
                checked={formData.residencePermitQuestion === true}
                onChange={() => setFormData({ ...formData, residencePermitQuestion: true })}
                className="mr-2"
              />
              <span>Yes</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="residencePermitQuestion"
                checked={formData.residencePermitQuestion === false}
                onChange={() => setFormData({ ...formData, residencePermitQuestion: false })}
                className="mr-2"
              />
              <span>No</span>
            </label>
          </div>
        </div>

        <div className="flex gap-4 pt-6">
          {onBack && (
            <button type="button" onClick={onBack} className="btn-secondary flex-1">
              Back
            </button>
          )}
          <button type="submit" className="btn-primary flex-1">
            Next
          </button>
        </div>
      </form>
    </div>
  );
}

