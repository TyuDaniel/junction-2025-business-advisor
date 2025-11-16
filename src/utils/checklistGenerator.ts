import type { IntakeData, ChecklistItem } from '../types/intake';

export function generateChecklist(intakeData: IntakeData): ChecklistItem[] {
  const items: ChecklistItem[] = [];
  const { aboutYou, businessIdea, experience, questions } = intakeData;

  // Always include basic items
  items.push({
    id: 'id',
    text: 'Bring an ID or passport',
    checked: false,
  });

  items.push({
    id: 'business-idea',
    text: 'Bring your business idea summary',
    checked: false,
  });

  // Business plan status
  if (experience.businessPlanStatus === 'started' || experience.businessPlanStatus === 'ready') {
    items.push({
      id: 'business-plan',
      text: experience.businessPlanStatus === 'ready'
        ? 'Bring your completed business plan'
        : 'Bring any drafts of your business plan',
      checked: false,
    });
  }

  // Residence permit related
  if (aboutYou.immigrantBackground === 'yes' || aboutYou.residencePermitQuestion || experience.selectedTopics.includes('residence-permits')) {
    items.push({
      id: 'residence-permit',
      text: 'If you have questions about residence permits, bring your current permit details',
      checked: false,
    });
  }

  // Registration documents (if not already registered)
  if (businessIdea.stage !== 'already-registered') {
    items.push({
      id: 'registration-docs',
      text: 'Bring any documents related to business registration (if you have started)',
      checked: false,
    });
  }

  // Banking related
  if (experience.selectedTopics.includes('banking')) {
    items.push({
      id: 'banking-docs',
      text: 'Bring identification documents for opening a business bank account',
      checked: false,
    });
  }

  // Funding related
  if (experience.selectedTopics.includes('funding')) {
    items.push({
      id: 'funding-info',
      text: 'Bring information about your funding needs and any grant applications you\'ve started',
      checked: false,
    });
  }

  // Questions list
  if (questions.topQuestions.some(q => q.trim())) {
    items.push({
      id: 'questions',
      text: 'Bring a list of your top questions (you can use the summary from this tool)',
      checked: false,
    });
  }

  // Language preference
  if (aboutYou.preferredLanguage !== 'Finnish') {
    items.push({
      id: 'language',
      text: `Note: Your preferred language is ${aboutYou.preferredLanguage}. Confirm with your advisor if they can accommodate this.`,
      checked: false,
    });
  }

  // Additional documents for international founders
  if (aboutYou.immigrantBackground === 'yes') {
    items.push({
      id: 'international-docs',
      text: 'Bring copies of your residence permit and passport',
      checked: false,
    });
  }

  return items;
}

