import { useIntake } from '../../context/IntakeContext';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { generateRoadmap } from '../../utils/roadmapGenerator';
import { generateChecklist } from '../../utils/checklistGenerator';
import { generateAdvisorBrief } from '../../utils/advisorBriefGenerator';
import Roadmap from './Roadmap';
import Checklist from './Checklist';
import AdvisorSummary from './AdvisorSummary';
import type { RoadmapStep, ChecklistItem, AdvisorBrief } from '../../types/intake';

export default function Dashboard() {
  const { intakeData } = useIntake();
  const navigate = useNavigate();
  const [roadmap, setRoadmap] = useState<RoadmapStep[]>([]);
  const [checklist, setChecklist] = useState<ChecklistItem[]>([]);
  const [advisorBrief, setAdvisorBrief] = useState<AdvisorBrief | null>(null);

  useEffect(() => {
    if (!intakeData) {
      navigate('/');
      return;
    }

    setRoadmap(generateRoadmap(intakeData));
    setChecklist(generateChecklist(intakeData));
    setAdvisorBrief(generateAdvisorBrief(intakeData));
  }, [intakeData, navigate]);

  if (!intakeData) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Your Espoo startup preparation plan
          </h1>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-sm text-yellow-800">
              <strong>Note:</strong> This is a draft based on your answers. A human advisor will help you refine it.
            </p>
          </div>
        </div>

        <div className="space-y-8">
          {roadmap.length > 0 && <Roadmap steps={roadmap} />}
          {checklist.length > 0 && <Checklist items={checklist} />}
          {advisorBrief && <AdvisorSummary brief={advisorBrief} />}
        </div>

        <div className="mt-12 card text-center">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Next steps</h3>
          <button className="btn-primary">
            Book your advisory meeting (mock)
          </button>
        </div>
      </div>
    </div>
  );
}

