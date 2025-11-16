import { useNavigate } from 'react-router-dom';
import type { AdvisorBrief } from '../../types/intake';

interface AdvisorSummaryProps {
  brief: AdvisorBrief;
}

export default function AdvisorSummary({ brief }: AdvisorSummaryProps) {
  const navigate = useNavigate();

  return (
    <div className="card">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Summary for your advisor</h2>
      <p className="text-gray-600 mb-6">
        Share this summary with your business advisor to help them understand your situation before your meeting.
      </p>
      
      <div className="bg-gray-50 rounded-lg p-6 space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">Your profile snapshot</h3>
          <p className="text-gray-900">
            {brief.clientType} with {brief.background.toLowerCase()} background, planning a {brief.businessIdea.type.toLowerCase()} in Espoo.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">Your business idea</h3>
          <p className="text-gray-900">{brief.businessIdea.description}</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">Your selected main topics</h3>
          <div className="flex flex-wrap gap-2">
            {brief.needs.map((need, index) => (
              <span key={index} className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                {need}
              </span>
            ))}
          </div>
        </div>

        {brief.keyQuestions.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">Your top questions</h3>
            <ol className="list-decimal list-inside space-y-1 text-gray-900">
              {brief.keyQuestions.map((question, index) => (
                <li key={index}>{question}</li>
              ))}
            </ol>
          </div>
        )}
      </div>

      <button
        onClick={() => navigate('/advisor-brief')}
        className="btn-primary w-full mt-6"
      >
        View advisor brief
      </button>
    </div>
  );
}

