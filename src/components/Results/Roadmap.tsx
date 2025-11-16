import type { RoadmapStep } from '../../types/intake';

interface RoadmapProps {
  steps: RoadmapStep[];
}

export default function Roadmap({ steps }: RoadmapProps) {
  return (
    <div className="card">
      <h2 className="text-2xl font-bold text-white mb-6">Your personalized roadmap</h2>
      <div className="space-y-6">
        {steps.map((step) => (
          <div key={step.id} className="border-l-4 border-primary-500 pl-6 pb-6 last:pb-0">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center font-semibold text-white">
                {step.id}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-gray-300 mb-4">{step.description}</p>
                <div className="bg-gray-700 rounded-lg p-4">
                  <h4 className="text-sm font-semibold text-white mb-2">What to prepare:</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-300">
                    {step.preparationItems.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                {step.relatedConcerns && (
                  <p className="mt-3 text-sm text-primary-400 italic">
                    Related to your concerns: {step.relatedConcerns}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 p-4 bg-blue-900/30 border border-blue-700 rounded-lg">
        <p className="text-sm text-blue-200">
          <strong>Note:</strong> This roadmap is a draft based on your answers. A human advisor will help you refine it and provide personalized guidance.
        </p>
      </div>
    </div>
  );
}

