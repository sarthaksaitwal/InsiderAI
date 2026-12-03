/**
 * Sample articles used while the content pipeline is being set up.
 * Every entry is flagged `sample: true` and the website labels it as sample
 * content. Replace these with articles written and approved by the team.
 *
 * Body content is an array of blocks: { type: 'p' | 'h2' | 'ul' | 'quote', ... }
 */
const articles = [
  {
    slug: 'what-is-a-world-model',
    title: 'What is a world model, and why are researchers excited about it?',
    excerpt:
      'Language models predict the next word. World models try to predict what happens next in an environment. Here is what that difference means.',
    category: 'ai-research',
    tags: ['World models', 'Research', 'Explainer'],
    publishedAt: '2026-11-24',
    readingMinutes: 6,
    author: 'InsiderAI team',
    sample: true,
    content: [
      {
        type: 'p',
        text: 'A world model is an internal representation that lets an AI system simulate how an environment behaves. Given what it sees now and an action it might take, the model predicts what it will see next.',
      },
      {
        type: 'p',
        text: 'People do this constantly. Before you reach for a glass, you already expect how heavy it is and where your hand will land. You run a small simulation before you act. World models try to give machines that same ability.',
      },
      { type: 'h2', text: 'How it differs from a language model' },
      {
        type: 'p',
        text: 'A language model learns patterns in text. A world model learns patterns in how states change over time — often from video, sensor data or interaction with a simulated environment. The goal is not to describe the world, but to anticipate it.',
      },
      { type: 'h2', text: 'Why it matters' },
      {
        type: 'ul',
        items: [
          'Planning: an agent can try actions inside its model before trying them for real.',
          'Data efficiency: learning in simulation can reduce how much costly real-world data is needed.',
          'Robotics and autonomy: physical systems need to predict consequences, not just recognise objects.',
        ],
      },
      {
        type: 'quote',
        text: 'The interesting question is not whether a model can describe a scene, but whether it can tell you what happens if you push something.',
      },
      { type: 'h2', text: 'Open questions' },
      {
        type: 'p',
        text: 'World models still struggle with long time horizons, rare events and keeping predictions physically consistent. These are active research areas, and part of what we are exploring at InsiderAI.',
      },
    ],
  },
  {
    slug: 'multi-agent-systems-explained',
    title: 'Multi-agent AI systems, explained without the hype',
    excerpt:
      'Several specialised agents working together can outperform one generalist — or create a mess. A practical look at when the approach helps.',
    category: 'ai-research',
    tags: ['Multi-agent systems', 'Applied AI'],
    publishedAt: '2026-11-10',
    readingMinutes: 7,
    author: 'InsiderAI team',
    sample: true,
    content: [
      {
        type: 'p',
        text: 'A multi-agent system splits a task between several AI agents, each with its own role, instructions and tools. One agent might research, another write, a third check the result.',
      },
      { type: 'h2', text: 'When it helps' },
      {
        type: 'ul',
        items: [
          'The task has clearly separable steps with different skills.',
          'Independent checking improves quality — one agent reviews another’s output.',
          'Work can run in parallel, such as researching several sources at once.',
        ],
      },
      { type: 'h2', text: 'When it does not' },
      {
        type: 'p',
        text: 'More agents means more coordination, more cost and more places for errors to compound. If a single well-instructed model can do the job, adding agents usually makes the system slower and harder to debug.',
      },
      {
        type: 'quote',
        text: 'Start with one agent. Add a second only when you can name the specific failure it fixes.',
      },
      { type: 'h2', text: 'Design questions worth asking' },
      {
        type: 'ul',
        items: [
          'How do agents share context without overwhelming each other?',
          'Who decides when the task is finished?',
          'How will you trace which agent caused a wrong answer?',
        ],
      },
    ],
  },
  {
    slug: 'neuroscience-and-ai',
    title: 'What neuroscience can still teach artificial intelligence',
    excerpt:
      'Neural networks borrowed a metaphor from the brain decades ago. Researchers are returning to neuroscience for ideas about memory, efficiency and learning.',
    category: 'ai-research',
    tags: ['Neuroscience', 'Emerging architectures'],
    publishedAt: '2026-10-27',
    readingMinutes: 5,
    author: 'InsiderAI team',
    sample: true,
    content: [
      {
        type: 'p',
        text: 'Artificial neural networks were loosely inspired by biological neurons, but modern AI has drifted far from how brains actually work. That gap is itself a source of research ideas.',
      },
      { type: 'h2', text: 'Three areas of overlap' },
      {
        type: 'ul',
        items: [
          'Memory: brains consolidate and replay experiences; AI systems are experimenting with similar mechanisms to learn continuously.',
          'Energy efficiency: the brain runs on roughly the power of a light bulb, which motivates work on sparse and event-driven computation.',
          'Learning from little data: people generalise from a handful of examples in ways most models still cannot.',
        ],
      },
      {
        type: 'p',
        text: 'Not every biological detail is useful to copy. The value is in asking better questions about what intelligence needs, and testing those ideas in software.',
      },
    ],
  },
  {
    slug: 'run-a-feasibility-study-before-building',
    title: 'Run a feasibility study before you build an AI feature',
    excerpt:
      'A short, structured check can save months of building the wrong thing. A simple framework for business owners considering AI.',
    category: 'industry-insights',
    tags: ['Consultancy', 'Strategy'],
    publishedAt: '2026-10-14',
    readingMinutes: 5,
    author: 'InsiderAI team',
    sample: true,
    content: [
      {
        type: 'p',
        text: 'Many AI projects fail not because the technology is weak, but because nobody checked whether the problem, the data and the expected outcome fit together.',
      },
      { type: 'h2', text: 'Four questions to answer first' },
      {
        type: 'ul',
        items: [
          'Problem: what decision or task gets better, and how will you know?',
          'Data: do you have the information the system needs, and are you allowed to use it?',
          'Fit: would a simpler rule, spreadsheet or existing tool solve it?',
          'Risk: what happens when the AI is wrong, and who catches it?',
        ],
      },
      {
        type: 'p',
        text: 'If those answers are unclear, the right next step is usually a small experiment — not a full product build.',
      },
    ],
  },
  {
    slug: 'how-to-evaluate-an-ai-tool',
    title: 'How to evaluate an AI tool in an afternoon',
    excerpt:
      'A step-by-step method for testing whether an AI product actually works for your use case, before you commit to it.',
    category: 'tutorials',
    tags: ['Tutorial', 'Applied AI'],
    publishedAt: '2026-09-30',
    readingMinutes: 8,
    author: 'InsiderAI team',
    sample: true,
    content: [
      {
        type: 'p',
        text: 'Demos are designed to impress. Your own examples are what tell you whether a tool will hold up.',
      },
      { type: 'h2', text: 'The method' },
      {
        type: 'ul',
        items: [
          'Collect 20 real examples from your work, including a few awkward edge cases.',
          'Write down what a good answer looks like for each, before you run the tool.',
          'Run every example and score the output: right, partly right, or wrong.',
          'Look closely at the wrong answers — are they occasional or systematic?',
          'Estimate the time spent checking outputs, not just the time saved generating them.',
        ],
      },
      {
        type: 'quote',
        text: 'If you cannot describe a good answer in advance, you cannot tell whether the tool gave you one.',
      },
    ],
  },
  {
    slug: 'insider-notes-issue-1',
    title: 'Insider Notes, issue 1: what we are reading this month',
    excerpt:
      'The first issue of our newsletter: the research directions, tools and questions our team kept coming back to.',
    category: 'newsletter',
    tags: ['Newsletter'],
    publishedAt: '2026-09-15',
    readingMinutes: 4,
    author: 'InsiderAI team',
    sample: true,
    content: [
      {
        type: 'p',
        text: 'Insider Notes is a short monthly round-up from the InsiderAI team: what we researched, what we built and what we are curious about next.',
      },
      { type: 'h2', text: 'In this issue' },
      {
        type: 'ul',
        items: [
          'Why world models are getting so much attention.',
          'A practical checklist for testing AI tools on your own data.',
          'Notes from building software for traditional industries.',
        ],
      },
      {
        type: 'p',
        text: 'Subscribe on the Insights page to get the next issue in your inbox.',
      },
    ],
  },
];

export const ARTICLE_CATEGORIES = Object.freeze([
  'ai-research',
  'technology-updates',
  'industry-insights',
  'tutorials',
  'newsletter',
]);

export default articles;
