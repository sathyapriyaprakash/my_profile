export const PROJECTS = [
  {
    id: 'pokequest',
    index: '01',
    title: 'PokéQuest',
    category: 'Interactive Web App',
    summary:
      'An interactive Pokémon exploration application with Pokémon discovery, collection, comparison and team-building features.',
    highlights: [
      'Real-time Pokémon discovery & stat exploration via PokéAPI',
      'Personal collection tracking, head-to-head comparison & custom team builder',
      'Fast client-side state & asynchronous data fetching with Axios',
    ],
    technologies: ['React', 'Vite', 'JavaScript', 'Axios', 'PokéAPI', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/sathyapriyaprakash/PokeQuest-React',
    liveUrl: 'https://poke-quest-react.vercel.app/',
    accent: 'cyan',
    mockupType: 'pokequest',
  },
  {
    id: 'ai-resume-analyzer',
    index: '02',
    title: 'AI Resume Analyzer & Career Recommendation System',
    category: 'AI & Data Engineering',
    summary:
      'An AI-powered application that analyzes uploaded resumes, identifies skills and provides resume feedback and career recommendations.',
    highlights: [
      'Automated PDF text extraction and structured skill identification',
      'Actionable resume improvement suggestions powered by Google Gemini API',
      'Personalized career path recommendations rendered in an interactive Streamlit UI',
    ],
    technologies: ['Python', 'Streamlit', 'Google Gemini API', 'PDF Processing', 'Pandas'],
    githubUrl: null,
    liveUrl: null,
    accent: 'violet',
    mockupType: 'resume-ai',
  },
  {
    id: 'cafe-website',
    index: '03',
    title: 'Cafe Website',
    category: 'Frontend & UI Design',
    summary:
      'A responsive cafe website with an attractive food menu and user-friendly interface.',
    highlights: [
      'Clean visual hierarchy tailored for seamless menu browsing',
      'Responsive layout adapting across desktop, tablet, and mobile viewports',
      'Interactive vanilla JavaScript UI elements and curated visual presentation',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/sathyapriyaprakash/cafe_website',
    liveUrl: null,
    accent: 'blue',
    mockupType: 'cafe',
  },
];
