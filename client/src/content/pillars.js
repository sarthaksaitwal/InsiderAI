export const pillars = [
  {
    id: 'research',
    number: '01',
    title: 'Research',
    tagline: 'Explore emerging intelligence.',
    color: 'var(--color-research)',
    message: 'We don’t just follow what’s happening in technology. We explore what could happen next.',
    short:
      'Independent and commissioned research into multi-agent systems, world models, neuroscience-inspired AI and other emerging architectures.',
    overview: [
      'Some of our research starts with a question the team can’t stop thinking about. Some starts with a company that has a problem nobody has solved yet. Either way, the work is the same: understand the problem properly, test ideas against reality, and write down what we actually learned.',
      'We take on research from scratch, feasibility studies for organisations weighing up AI, and research that feeds directly into a product or solution.',
    ],
    areasTitle: 'Where we’re looking',
    areas: [
      { title: 'Multi-agent AI systems', text: 'How specialised agents coordinate, check each other and divide complex work.' },
      { title: 'Neuroscience and AI', text: 'Ideas from memory, learning and efficiency in the brain, tested in software.' },
      { title: 'World models', text: 'Systems that learn how an environment behaves so they can plan before they act.' },
      { title: 'Emerging AI architectures', text: 'New model designs beyond today’s mainstream, and what they make possible.' },
      { title: 'Applied artificial intelligence', text: 'Taking research out of the notebook and into real business settings.' },
      { title: 'Experimental technologies', text: 'Early-stage tools and techniques worth testing before everyone else does.' },
      { title: 'Advanced AI applications', text: 'Using frontier capabilities where they genuinely change the outcome.' },
    ],
    serviceGroups: [
      {
        title: 'Research services',
        items: [
          'Independent AI research',
          'Company-specific research',
          'Research from scratch',
          'AI research consultancy',
          'Technical feasibility studies',
          'Exploration of emerging technologies',
          'Research-driven solution development',
        ],
      },
    ],
    projectCategory: 'research',
    cta: 'Bring us a research question',
  },
  {
    id: 'consultancy',
    number: '02',
    title: 'Consultancy',
    tagline: 'Find the right direction.',
    color: 'var(--color-consultancy)',
    message: 'Good ideas need the right direction. We help businesses find it.',
    short:
      'Technology, product, business and compliance guidance for teams making decisions about where to go next.',
    overview: [
      'Businesses rarely need more options. They need help choosing. We combine technical knowledge with business thinking to help teams understand their situation, weigh up the trade-offs and decide with confidence.',
      'That can mean choosing the right technology, validating a product idea before investing in it, improving how a process runs, or understanding which compliance requirements apply.',
    ],
    serviceGroups: [
      {
        title: 'Technology consultancy',
        items: [
          'Software consultancy',
          'Technology strategy',
          'Technical feasibility assessment',
          'Technology selection',
          'Existing software evaluation',
        ],
      },
      {
        title: 'Product and innovation consultancy',
        items: [
          'Product ideation',
          'Business idea validation',
          'Product customisation',
          'Digital transformation',
          'Solution architecture guidance',
        ],
      },
      {
        title: 'Business consultancy',
        items: [
          'Business direction and planning',
          'Business process improvement',
          'Operational guidance',
          'Technology-driven business decisions',
        ],
      },
      {
        title: 'Compliance consultancy',
        items: [
          'Business compliance guidance',
          'Support with regulatory compliance processes',
          'Compliance process guidance',
          'Understanding which requirements apply to you',
        ],
        note: 'Compliance consultancy is business guidance and process support. InsiderAI is not a law firm and does not provide legal representation.',
      },
    ],
    cta: 'Talk through a decision',
  },
  {
    id: 'saas',
    number: '03',
    title: 'SaaS',
    tagline: 'Turn ideas into solutions.',
    color: 'var(--color-saas)',
    message: 'We turn ideas into software that solves real problems.',
    short:
      'Software products for many users, and custom software built around one business’s way of working.',
    overview: [
      'We build software two ways. Some of it is product software — platforms designed to serve many users and grow with them. The rest is custom: systems shaped around a specific business, its industry and the way its people actually work.',
      'Both start in the same place: understanding the problem before writing code, and shipping something people use.',
    ],
    serviceGroups: [
      {
        title: 'Software products',
        items: [
          'SaaS applications',
          'E-commerce platforms',
          'Business management tools',
          'Web-based applications',
          'Scalable digital products',
        ],
      },
      {
        title: 'Custom software solutions',
        items: [
          'Industry-specific software',
          'Custom business applications',
          'Workflow automation',
          'Software customisation',
          'Digital infrastructure',
          'Business process digitisation',
        ],
      },
    ],
    projectCategory: null,
    cta: 'Start a software project',
  },
  {
    id: 'content',
    number: '04',
    title: 'Content',
    tagline: 'Share knowledge and insights.',
    color: 'var(--color-content)',
    message: 'Knowledge grows when it is shared.',
    short:
      'Instagram pages, newsletters, explainers and articles that make emerging technology easier to understand.',
    overview: [
      'Technology moves fast, and most explanations of it are either too shallow or too dense. We write and post for people who want to actually understand what’s changing.',
      'Our content runs across more than ten Instagram pages, each focused on a different corner of technology, alongside newsletters, articles and explainers here on the site.',
    ],
    serviceGroups: [
      {
        title: 'What we publish',
        items: [
          'Educational technology content',
          'AI explainers and tutorials',
          'Emerging technology updates',
          'Technology newsletters',
          'Industry insights',
          'Developments across the AI ecosystem',
        ],
      },
    ],
    cta: 'Collaborate on content',
  },
];

export const pillarById = Object.fromEntries(pillars.map((pillar) => [pillar.id, pillar]));
