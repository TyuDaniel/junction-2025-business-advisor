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
    const isEUStudent = aboutYou.immigrantBackground === 'yes' && 
                       (aboutYou.countryOfOrigin?.toLowerCase().includes('ireland') || 
                        aboutYou.countryOfOrigin?.toLowerCase().includes('eu'));
    
    steps.push({
      id: 2,
      title: 'Register your company',
      description: experience.knowledgeLevel === 'nothing' || experience.knowledgeLevel === 'basic'
        ? isEUStudent
          ? 'Register your business with the Finnish Trade Register (PRH). As an EU citizen, you have the right to establish a business in Finland. Your advisor will guide you through the online registration process, which is straightforward for EU citizens.'
          : 'Register your business with the Finnish Trade Register (PRH - Patentti- ja rekisterihallitus). Your advisor will guide you through the online registration process step by step.'
        : 'Register your business with PRH. You may be familiar with the process, but your advisor can help ensure all requirements are met.',
      preparationItems: [
        'Choose your business name (check availability)',
        'Prepare your business address',
        'Gather required identification documents',
        isEUStudent 
          ? 'Bring your EU passport or national ID card (EU citizens don\'t need a separate residence permit for business)'
          : aboutYou.immigrantBackground === 'yes' ? 'Ensure your residence permit allows entrepreneurship' : undefined,
        isEUStudent ? 'Consider if you need to register with TE Services (if combining studies and business)' : undefined,
      ].filter(Boolean) as string[],
      relatedConcerns: experience.selectedTopics.includes('business-registration')
        ? 'This directly addresses your business registration needs.'
        : undefined,
    });
  }

  // Step 3: Set up taxation and accounting
  if (experience.selectedTopics.includes('taxation') || experience.knowledgeLevel === 'nothing' || experience.knowledgeLevel === 'basic') {
    const isEUStudent = aboutYou.immigrantBackground === 'yes' && 
                       (aboutYou.countryOfOrigin?.toLowerCase().includes('ireland') || 
                        aboutYou.countryOfOrigin?.toLowerCase().includes('eu'));
    
    steps.push({
      id: steps.length + 1,
      title: 'Set up taxation and accounting',
      description: isEUStudent && experience.knowledgeLevel === 'nothing'
        ? 'Understand Finnish tax obligations for student entrepreneurs. As a student running a business, you\'ll need to understand how business income affects your student status, tax deductions available to students, and when you need to register for VAT. Your advisor will help you navigate these requirements.'
        : experience.knowledgeLevel === 'nothing'
        ? 'Understand Finnish tax obligations for your business type. You\'ll need to register for VAT if applicable, understand income tax, and set up proper accounting practices.'
        : 'Ensure your tax setup is correct for your business type. Your advisor will help you understand VAT registration, tax obligations, and accounting requirements.',
      preparationItems: [
        'Understand if you need to register for VAT',
        'Learn about Finnish tax rates and deadlines',
        isEUStudent ? 'Understand how business income affects student benefits and tax-free income limits' : undefined,
        'Consider hiring an accountant or using accounting software',
        'Prepare to track all business expenses from day one',
        isEUStudent ? 'Learn about tax deductions available to student entrepreneurs' : undefined,
      ].filter(Boolean) as string[],
      relatedConcerns: experience.selectedTopics.includes('taxation')
        ? 'This addresses your taxation questions.'
        : undefined,
    });
  }

  // Step 4: Open a business bank account
  if (experience.selectedTopics.includes('banking') || experience.knowledgeLevel === 'nothing' || experience.knowledgeLevel === 'basic') {
    const isEUStudent = aboutYou.immigrantBackground === 'yes' && 
                       (aboutYou.countryOfOrigin?.toLowerCase().includes('ireland') || 
                        aboutYou.countryOfOrigin?.toLowerCase().includes('eu'));
    
    steps.push({
      id: steps.length + 1,
      title: 'Open a business bank account',
      description: isEUStudent
        ? 'Open a business bank account in Finland. As an EU citizen, the process is straightforward. Some banks like OP, Nordea, and Danske Bank have experience with international entrepreneurs. Your advisor can recommend banks that work well with student entrepreneurs.'
        : aboutYou.immigrantBackground === 'yes'
        ? 'Open a business bank account in Finland. This process may require additional documentation if you\'re an international founder. Your advisor can recommend banks that work well with international entrepreneurs.'
        : 'Open a business bank account. Your advisor can help you choose a bank and understand the requirements.',
      preparationItems: [
        'Research Finnish banks and their business account options',
        'Prepare company registration documents',
        'Have your business ID ready',
        isEUStudent 
          ? 'Bring your EU passport or national ID card'
          : aboutYou.immigrantBackground === 'yes' ? 'Prepare your residence permit and passport' : undefined,
        'Understand minimum balance requirements',
        isEUStudent ? 'Some banks may ask about your student status - be prepared to discuss how you\'ll balance studies and business' : undefined,
      ].filter(Boolean) as string[],
      relatedConcerns: experience.selectedTopics.includes('banking')
        ? 'This addresses your banking needs.'
        : undefined,
    });
  }

  // Step 5: Explore funding options
  if (experience.selectedTopics.includes('funding') || businessIdea.businessType === 'technology-startup') {
    const isEUStudent = aboutYou.immigrantBackground === 'yes' && 
                       (aboutYou.countryOfOrigin?.toLowerCase().includes('ireland') || 
                        aboutYou.countryOfOrigin?.toLowerCase().includes('eu'));
    
    steps.push({
      id: steps.length + 1,
      title: 'Explore funding options in Espoo / Finland',
      description: isEUStudent && businessIdea.businessType === 'technology-startup'
        ? 'Espoo and Finland offer excellent funding opportunities for student entrepreneurs, especially in tech. As an EU citizen, you\'re eligible for many programs including Business Finland grants, student entrepreneur programs, and local Espoo startup support. Your advisor will help you identify student-specific funding options.'
        : businessIdea.businessType === 'technology-startup'
        ? 'Espoo and Finland offer various funding opportunities for startups, including grants, loans, and equity financing. Your advisor will help you identify the best options for your stage.'
        : 'Explore funding options available in Espoo and Finland. There are grants, loans, and other financial support programs for new businesses.',
      preparationItems: [
        'Research Business Finland grants and programs (EU citizens are eligible)',
        isEUStudent ? 'Look into student entrepreneur programs and university startup support' : undefined,
        'Look into local Espoo business support programs',
        'Prepare a basic business plan or pitch',
        'Understand the difference between grants, loans, and equity',
        'Consider your funding needs and timeline',
        isEUStudent ? 'Check if your university offers entrepreneurship grants or competitions' : undefined,
      ].filter(Boolean) as string[],
      relatedConcerns: experience.selectedTopics.includes('funding')
        ? 'This addresses your funding questions.'
        : undefined,
    });
  }

  // Step 6: Residence permits (if applicable)
  if (aboutYou.immigrantBackground === 'yes' && (experience.selectedTopics.includes('residence-permits') || aboutYou.residencePermitQuestion)) {
    const isEUStudent = aboutYou.immigrantBackground === 'yes' && 
                       (aboutYou.countryOfOrigin?.toLowerCase().includes('ireland') || 
                        aboutYou.countryOfOrigin?.toLowerCase().includes('eu'));
    
    steps.push({
      id: steps.length + 1,
      title: isEUStudent 
        ? 'Understand EU citizen rights and study permit considerations'
        : 'Address residence permit requirements',
      description: isEUStudent
        ? 'As an EU citizen, you have the right to establish a business in Finland without a separate residence permit. However, if you\'re studying, you should understand how running a business affects your student status and any study permit requirements. Your advisor can clarify the regulations.'
        : 'If you need a residence permit for entrepreneurship, your advisor can guide you through the process and requirements.',
      preparationItems: isEUStudent
        ? [
            'Understand that EU citizens don\'t need a residence permit for business',
            'Check if you have a study permit and how business activities affect it',
            'Register with TE Services if combining studies and business (may be required)',
            'Understand your rights as an EU citizen entrepreneur',
            'Consider tax implications of being both a student and business owner',
          ]
        : [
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
    const isEUStudent = aboutYou.immigrantBackground === 'yes' && 
                       (aboutYou.countryOfOrigin?.toLowerCase().includes('ireland') || 
                        aboutYou.countryOfOrigin?.toLowerCase().includes('eu'));
    
    steps.push({
      id: steps.length + 1,
      title: 'Understand Finnish business culture',
      description: isEUStudent
        ? 'Learn about Finnish business practices, communication styles, and networking opportunities. As a student entrepreneur, you\'ll also want to connect with other student founders and understand how Finnish business culture differs from Irish business culture.'
        : 'Learn about Finnish business practices, communication styles, and networking opportunities.',
      preparationItems: [
        'Research Finnish business etiquette',
        'Understand communication preferences (direct, honest - similar to Irish directness but more reserved)',
        'Explore networking opportunities in Espoo, especially student entrepreneur communities',
        'Learn about Finnish work-life balance culture',
        isEUStudent ? 'Connect with other international student entrepreneurs in Espoo' : undefined,
        isEUStudent ? 'Understand how to balance Finnish business expectations with student life' : undefined,
      ].filter(Boolean) as string[],
      relatedConcerns: experience.selectedTopics.includes('business-culture')
        ? 'This addresses your business culture questions.'
        : 'This will help you navigate Finnish business culture as an international founder.',
    });
  }
  
  // Step 9: Student-specific considerations (if applicable)
  const isEUStudent = aboutYou.immigrantBackground === 'yes' && 
                     (aboutYou.countryOfOrigin?.toLowerCase().includes('ireland') || 
                      aboutYou.countryOfOrigin?.toLowerCase().includes('eu'));
  
  if (isEUStudent && (experience.selectedTopics.includes('business-culture') || experience.knowledgeLevel === 'nothing')) {
    steps.push({
      id: steps.length + 1,
      title: 'Balance studies and entrepreneurship',
      description: 'Running a business while studying requires careful planning. Understand how to manage your time, tax obligations as a student entrepreneur, and any university requirements or support programs available.',
      preparationItems: [
        'Understand tax implications of being a student entrepreneur (income limits, deductions)',
        'Check your university\'s policies on student entrepreneurship',
        'Explore time management strategies for balancing studies and business',
        'Look into student entrepreneur support programs at your university',
        'Consider registering with TE Services if required for your situation',
        'Understand how business income might affect student benefits or grants',
      ],
      relatedConcerns: 'This addresses concerns about balancing studies and business.',
    });
  }

  return steps;
}

