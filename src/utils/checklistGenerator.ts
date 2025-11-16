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
    const isEUStudent = aboutYou.countryOfOrigin?.toLowerCase().includes('ireland') || 
                       aboutYou.countryOfOrigin?.toLowerCase().includes('eu');
    
    if (isEUStudent) {
      items.push({
        id: 'eu-docs',
        text: 'Bring your EU passport or national ID card',
        checked: false,
      });
      
      items.push({
        id: 'student-docs',
        text: 'Bring your student ID and any study permit documentation (if applicable)',
        checked: false,
      });
      
      items.push({
        id: 'university-info',
        text: 'Bring information about your university and study program (some advisors can help connect you with university entrepreneurship resources)',
        checked: false,
      });
    } else {
      items.push({
        id: 'international-docs',
        text: 'Bring copies of your residence permit and passport',
        checked: false,
      });
    }
  }

  // Student-specific items
  const isEUStudent = aboutYou.immigrantBackground === 'yes' && 
                     (aboutYou.countryOfOrigin?.toLowerCase().includes('ireland') || 
                      aboutYou.countryOfOrigin?.toLowerCase().includes('eu'));
  
  if (isEUStudent) {
    items.push({
      id: 'student-balance',
      text: 'Prepare to discuss how you plan to balance your studies with running a business',
      checked: false,
    });
    
    items.push({
      id: 'student-funding',
      text: 'If interested in student-specific funding, bring information about your university and any existing grants or scholarships',
      checked: false,
    });
  }

  return items;
}

