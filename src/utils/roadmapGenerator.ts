import type { IntakeData, RoadmapStep } from '../types/intake';

export function generateRoadmap(intakeData: IntakeData): RoadmapStep[] {
  const steps: RoadmapStep[] = [];
  const { aboutYou, businessIdea, experience } = intakeData;
  
  // Step 1: Clarify business form (always included)
  steps.push({
    id: 1,
    title: 'Clarify your business form',
    description: businessIdea.legalForm === 'not-sure'
      ? 'Determine the best legal structure for your business. Your advisor will help you choose between Toiminimi (sole trader) and Osakeyhtiö (limited company) based on your needs.'
      : `You've indicated interest in ${businessIdea.legalForm === 'toiminimi' ? 'Toiminimi' : businessIdea.legalForm === 'osakeyhtio' ? 'Osakeyhtiö' : 'a specific legal form'}. Your advisor will help you finalize this decision and understand the implications.`,
    preparationItems: [
      'Research the differences between Toiminimi and Osakeyhtiö',
      'Consider your business size and growth plans',
      'Think about liability and tax implications',
    ],
    relatedConcerns: experience.selectedTopics.includes('business-registration') 
      ? 'This addresses your interest in business registration.'
      : undefined,
  });

  // Step 2: Register your company (if not already registered)
  if (businessIdea.stage !== 'already-registered') {
    steps.push({
      id: 2,
      title: 'Register your company',
      description: experience.knowledgeLevel === 'nothing' || experience.knowledgeLevel === 'basic'
        ? 'Register your business with the Finnish Trade Register (PRH - Patentti- ja rekisterihallitus). Your advisor will guide you through the online registration process step by step.'
        : 'Register your business with PRH. You may be familiar with the process, but your advisor can help ensure all requirements are met.',
      preparationItems: [
        'Choose your business name (check availability)',
        'Prepare your business address',
        'Gather required identification documents',
        aboutYou.immigrantBackground === 'yes' ? 'Ensure your residence permit allows entrepreneurship' : undefined,
      ].filter(Boolean) as string[],
      relatedConcerns: experience.selectedTopics.includes('business-registration')
        ? 'This directly addresses your business registration needs.'
        : undefined,
    });
  }

  // Step 3: Set up taxation and accounting
  if (experience.selectedTopics.includes('taxation') || experience.knowledgeLevel === 'nothing' || experience.knowledgeLevel === 'basic') {
    steps.push({
      id: steps.length + 1,
      title: 'Set up taxation and accounting',
      description: experience.knowledgeLevel === 'nothing'
        ? 'Understand Finnish tax obligations for your business type. You\'ll need to register for VAT if applicable, understand income tax, and set up proper accounting practices.'
        : 'Ensure your tax setup is correct for your business type. Your advisor will help you understand VAT registration, tax obligations, and accounting requirements.',
      preparationItems: [
        'Understand if you need to register for VAT',
        'Learn about Finnish tax rates and deadlines',
        'Consider hiring an accountant or using accounting software',
        'Prepare to track all business expenses from day one',
      ],
      relatedConcerns: experience.selectedTopics.includes('taxation')
        ? 'This addresses your taxation questions.'
        : undefined,
    });
  }

  // Step 4: Open a business bank account
  if (experience.selectedTopics.includes('banking') || experience.knowledgeLevel === 'nothing' || experience.knowledgeLevel === 'basic') {
    steps.push({
      id: steps.length + 1,
      title: 'Open a business bank account',
      description: aboutYou.immigrantBackground === 'yes'
        ? 'Open a business bank account in Finland. This process may require additional documentation if you\'re an international founder. Your advisor can recommend banks that work well with international entrepreneurs.'
        : 'Open a business bank account. Your advisor can help you choose a bank and understand the requirements.',
      preparationItems: [
        'Research Finnish banks and their business account options',
        'Prepare company registration documents',
        'Have your business ID ready',
        aboutYou.immigrantBackground === 'yes' ? 'Prepare your residence permit and passport' : undefined,
        'Understand minimum balance requirements',
      ].filter(Boolean) as string[],
      relatedConcerns: experience.selectedTopics.includes('banking')
        ? 'This addresses your banking needs.'
        : undefined,
    });
  }

  // Step 5: Explore funding options
  if (experience.selectedTopics.includes('funding') || businessIdea.businessType === 'technology-startup') {
    steps.push({
      id: steps.length + 1,
      title: 'Explore funding options in Espoo / Finland',
      description: businessIdea.businessType === 'technology-startup'
        ? 'Espoo and Finland offer various funding opportunities for startups, including grants, loans, and equity financing. Your advisor will help you identify the best options for your stage.'
        : 'Explore funding options available in Espoo and Finland. There are grants, loans, and other financial support programs for new businesses.',
      preparationItems: [
        'Research Business Finland grants and programs',
        'Look into local Espoo business support programs',
        'Prepare a basic business plan or pitch',
        'Understand the difference between grants, loans, and equity',
        'Consider your funding needs and timeline',
      ],
      relatedConcerns: experience.selectedTopics.includes('funding')
        ? 'This addresses your funding questions.'
        : undefined,
    });
  }

  // Step 6: Residence permits (if applicable)
  if (aboutYou.immigrantBackground === 'yes' && (experience.selectedTopics.includes('residence-permits') || aboutYou.residencePermitQuestion)) {
    steps.push({
      id: steps.length + 1,
      title: 'Address residence permit requirements',
      description: 'If you need a residence permit for entrepreneurship, your advisor can guide you through the process and requirements.',
      preparationItems: [
        'Understand current residence permit status',
        'Research entrepreneurship residence permit requirements',
        'Prepare necessary documentation',
        'Consider timing of permit application vs. business registration',
      ],
      relatedConcerns: 'This addresses your residence permit questions.',
    });
  }

  // Step 7: Hiring employees (if applicable)
  if (experience.selectedTopics.includes('hiring')) {
    steps.push({
      id: steps.length + 1,
      title: 'Understand hiring requirements',
      description: 'Learn about Finnish employment law, contracts, and requirements before you start hiring.',
      preparationItems: [
        'Research Finnish employment contracts',
        'Understand minimum wage and benefits requirements',
        'Learn about payroll and tax obligations for employees',
        'Consider when you\'ll need your first employee',
      ],
      relatedConcerns: 'This addresses your hiring questions.',
    });
  }

  // Step 8: Business culture (if applicable)
  if (experience.selectedTopics.includes('business-culture') || (aboutYou.immigrantBackground === 'yes' && experience.knowledgeLevel === 'nothing')) {
    steps.push({
      id: steps.length + 1,
      title: 'Understand Finnish business culture',
      description: 'Learn about Finnish business practices, communication styles, and networking opportunities.',
      preparationItems: [
        'Research Finnish business etiquette',
        'Understand communication preferences (direct, honest)',
        'Explore networking opportunities in Espoo',
        'Learn about Finnish work-life balance culture',
      ],
      relatedConcerns: experience.selectedTopics.includes('business-culture')
        ? 'This addresses your business culture questions.'
        : 'This will help you navigate Finnish business culture as an international founder.',
    });
  }

  return steps;
}

