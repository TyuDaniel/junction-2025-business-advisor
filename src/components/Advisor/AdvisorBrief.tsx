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
    <div className="min-h-screen bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <button
            onClick={() => navigate('/results')}
            className="text-primary-400 hover:text-primary-300 mb-4 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to results
          </button>
          <h1 className="text-3xl font-bold text-white">
            Advisor Brief – {entrepreneurName}
          </h1>
        </div>

        <div className="card space-y-8">
          <section>
            <h2 className="text-xl font-semibold text-white mb-4 border-b border-gray-600 pb-2">
              Overview
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-gray-400">Client type</p>
                <p className="font-medium text-white">{brief.clientType}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Background</p>
                <p className="font-medium text-white">{brief.background}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Stage</p>
                <p className="font-medium text-white">{brief.stage}</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4 border-b border-gray-600 pb-2">
              Business Idea
            </h2>
            {brief.businessIdea.name && (
              <p className="text-sm text-gray-400 mb-1">Business name</p>
            )}
            {brief.businessIdea.name && (
              <p className="font-medium text-white mb-4">{brief.businessIdea.name}</p>
            )}
            <p className="text-sm text-gray-400 mb-1">Description</p>
            <p className="text-white mb-4">{brief.businessIdea.description}</p>
            <p className="text-sm text-gray-400 mb-1">Business type</p>
            <p className="font-medium text-white">{brief.businessIdea.type}</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4 border-b border-gray-600 pb-2">
              Needs & Focus Areas
            </h2>
            <div className="flex flex-wrap gap-2">
              {brief.needs.map((need, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-primary-600 text-white rounded-full text-sm font-medium"
                >
                  {need}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4 border-b border-gray-600 pb-2">
              Key Questions
            </h2>
            <ol className="list-decimal list-inside space-y-2 text-white">
              {brief.keyQuestions.map((question, index) => (
                <li key={index}>{question}</li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4 border-b border-gray-600 pb-2">
              Preparation Status
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-400 mb-1">Business plan</p>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                  brief.preparationStatus.businessPlan === 'Ready'
                    ? 'bg-green-800 text-green-200'
                    : brief.preparationStatus.businessPlan === 'In progress'
                    ? 'bg-yellow-800 text-yellow-200'
                    : 'bg-gray-700 text-gray-300'
                }`}>
                  {brief.preparationStatus.businessPlan}
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Documents prepared</p>
                <p className="text-white">{brief.preparationStatus.documentsPrepared}</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4 border-b border-gray-600 pb-2">
              Recommended Focus for This 45–60 Minute Meeting
            </h2>
            <ul className="space-y-2">
              {brief.recommendedFocus.map((focus, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">
                    {index + 1}
                  </span>
                  <span className="text-white">{focus}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="pt-6 border-t border-gray-600">
            <p className="text-xs text-gray-400 text-center italic">
              Generated by Espoo Pre-Advisor – draft for human review
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

