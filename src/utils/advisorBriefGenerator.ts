import type { IntakeData, AdvisorBrief } from '../types/intake';

export function generateAdvisorBrief(intakeData: IntakeData): AdvisorBrief {
  const { aboutYou, businessIdea, experience, questions } = intakeData;

  const clientType = 
    aboutYou.previousExperience === 'first-time' 
      ? 'First-time entrepreneur'
      : aboutYou.previousExperience === 'once'
      ? 'Repeat founder (second time)'
      : 'Experienced founder (multiple times)';

  const background = aboutYou.immigrantBackground === 'yes'
    ? `International (${aboutYou.countryOfOrigin || 'International background'})`
    : aboutYou.immigrantBackground === 'no'
    ? 'Finnish / Local'
    : 'Not specified';

  const stage = 
    businessIdea.stage === 'idea-only' ? 'Idea only'
    : businessIdea.stage === 'planning' ? 'Planning'
    : businessIdea.stage === 'almost-ready' ? 'Almost ready to register'
    : 'Already registered but needs help growing';

  const topicLabels: Record<string, string> = {
    'business-registration': 'Business registration',
    'taxation': 'Taxation',
    'funding': 'Funding / grants / loans',
    'banking': 'Banking & business account',
    'residence-permits': 'Residence permits',
    'hiring': 'Hiring employees',
    'business-culture': 'Business culture in Finland',
    'something-else': experience.otherTopic || 'Other topics',
  };

  const needs = experience.selectedTopics
    .map(topic => topicLabels[topic] || topic)
    .filter(Boolean);

  const keyQuestions = questions.topQuestions.filter(q => q.trim());

  const businessPlanStatus = 
    experience.businessPlanStatus === 'no' ? 'Not started'
    : experience.businessPlanStatus === 'started' ? 'In progress'
    : 'Ready';

  const documentsPrepared = 'See checklist in entrepreneur dashboard';

  // Generate recommended focus based on intake data
  const recommendedFocus: string[] = [];

  if (aboutYou.previousExperience === 'first-time' && experience.knowledgeLevel === 'nothing') {
    recommendedFocus.push('Provide comprehensive overview of Finnish business setup process');
  }

  if (businessIdea.legalForm === 'not-sure') {
    recommendedFocus.push('Help clarify legal business form (Toiminimi vs. Osakeyhtiö)');
  }

  if (experience.selectedTopics.includes('residence-permits') || aboutYou.residencePermitQuestion) {
    recommendedFocus.push('Address residence permit questions and requirements');
  }

  if (keyQuestions.length > 0) {
    recommendedFocus.push(`Address client's specific questions: ${keyQuestions[0].substring(0, 50)}...`);
  } else if (needs.length > 0) {
    recommendedFocus.push(`Focus on: ${needs[0]}`);
  }

  // Ensure we have 3 items
  while (recommendedFocus.length < 3) {
    if (businessIdea.stage === 'idea-only') {
      recommendedFocus.push('Help refine business idea and validate market opportunity');
    } else if (experience.selectedTopics.includes('funding')) {
      recommendedFocus.push('Discuss funding options and application processes');
    } else {
      recommendedFocus.push('Review next steps based on client\'s current stage');
    }
  }

  return {
    clientType,
    background,
    stage,
    businessIdea: {
      name: businessIdea.name,
      description: businessIdea.description,
      type: businessIdea.businessType.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
    },
    needs,
    keyQuestions,
    preparationStatus: {
      businessPlan: businessPlanStatus,
      documentsPrepared,
    },
    recommendedFocus: recommendedFocus.slice(0, 3),
  };
}

