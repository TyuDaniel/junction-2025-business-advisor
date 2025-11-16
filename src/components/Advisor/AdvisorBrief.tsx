import { useIntake } from '../../context/IntakeContext';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { generateAdvisorBrief } from '../../utils/advisorBriefGenerator';
import type { AdvisorBrief as AdvisorBriefType } from '../../types/intake';

export default function AdvisorBriefView() {
  const { intakeData } = useIntake();
  const navigate = useNavigate();
  const [brief, setBrief] = useState<AdvisorBriefType | null>(null);

  useEffect(() => {
    if (!intakeData) {
      navigate('/');
      return;
    }
    setBrief(generateAdvisorBrief(intakeData));
  }, [intakeData, navigate]);

  if (!brief) {
    return null;
  }

  const entrepreneurName = intakeData?.businessIdea.name || 'Client #123';

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <button
            onClick={() => navigate('/results')}
            className="text-primary-600 hover:text-primary-700 mb-4 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to results
          </button>
          <h1 className="text-3xl font-bold text-gray-900">
            Advisor Brief – {entrepreneurName}
          </h1>
        </div>

        <div className="card space-y-8">
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4 border-b border-gray-200 pb-2">
              Overview
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-gray-600">Client type</p>
                <p className="font-medium text-gray-900">{brief.clientType}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Background</p>
                <p className="font-medium text-gray-900">{brief.background}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Stage</p>
                <p className="font-medium text-gray-900">{brief.stage}</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4 border-b border-gray-200 pb-2">
              Business Idea
            </h2>
            {brief.businessIdea.name && (
              <p className="text-sm text-gray-600 mb-1">Business name</p>
            )}
            {brief.businessIdea.name && (
              <p className="font-medium text-gray-900 mb-4">{brief.businessIdea.name}</p>
            )}
            <p className="text-sm text-gray-600 mb-1">Description</p>
            <p className="text-gray-900 mb-4">{brief.businessIdea.description}</p>
            <p className="text-sm text-gray-600 mb-1">Business type</p>
            <p className="font-medium text-gray-900">{brief.businessIdea.type}</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4 border-b border-gray-200 pb-2">
              Needs & Focus Areas
            </h2>
            <div className="flex flex-wrap gap-2">
              {brief.needs.map((need, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium"
                >
                  {need}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4 border-b border-gray-200 pb-2">
              Key Questions
            </h2>
            <ol className="list-decimal list-inside space-y-2 text-gray-900">
              {brief.keyQuestions.map((question, index) => (
                <li key={index}>{question}</li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4 border-b border-gray-200 pb-2">
              Preparation Status
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Business plan</p>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                  brief.preparationStatus.businessPlan === 'Ready'
                    ? 'bg-green-100 text-green-700'
                    : brief.preparationStatus.businessPlan === 'In progress'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-gray-100 text-gray-700'
                }`}>
                  {brief.preparationStatus.businessPlan}
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Documents prepared</p>
                <p className="text-gray-900">{brief.preparationStatus.documentsPrepared}</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4 border-b border-gray-200 pb-2">
              Recommended Focus for This 45–60 Minute Meeting
            </h2>
            <ul className="space-y-2">
              {brief.recommendedFocus.map((focus, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">
                    {index + 1}
                  </span>
                  <span className="text-gray-900">{focus}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center italic">
              Generated by Espoo Pre-Advisor – draft for human review
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

