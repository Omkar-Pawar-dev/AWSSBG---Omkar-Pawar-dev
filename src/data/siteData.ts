export interface StatItem {
  id: string;
  label: string;
  value: string;
  note: string;
}

export interface TrackItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: 'cloud' | 'sparkles' | 'wrench' | 'trophy' | 'code' | 'mic' | 'users';
  accent: string;
  highlights: string[];
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  status: 'upcoming' | 'past';
  category: string;
  description: string;
  details: string[];
  bannerGradient: string;
  registerUrl?: string;
}

export interface LearningItem {
  id: string;
  title: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Builder';
  duration: string;
  description: string;
  topics: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  category: 'Cloud' | 'AI/ML' | 'Web' | 'DevOps';
  description: string;
  tech: string[];
  builders: string;
  repoUrl?: string;
  liveUrl?: string;
  gradient: string;
}

export interface ChapterRole {
  id: string;
  name: string;
  role: string;
  team: string;
  focus: string;
  initials: string;
  accent: string;
}

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Tracks', href: '#tracks' },
  { label: 'Events', href: '#events' },
  { label: 'Learning', href: '#learning' },
  { label: 'Projects', href: '#projects' },
  { label: 'Chapter', href: '#chapter' },
] as const;

export const COMMUNITY_STATS: StatItem[] = [
  { id: 'members', label: 'Founding Builders', value: '—', note: 'Live count opens post-launch' },
  { id: 'events', label: 'Events Planned', value: '—', note: 'Verified once published' },
  { id: 'workshops', label: 'Hands-on Labs', value: '—', note: 'Verified once completed' },
  { id: 'projects', label: 'Student Projects', value: '—', note: 'Showcase opens soon' },
  { id: 'reached', label: 'Students Reached', value: '—', note: 'Verified post-launch' },
  { id: 'speakers', label: 'Industry Speakers', value: '—', note: 'Confirmed roster soon' },
];

export const INTRO_PILLARS = [
  {
    title: 'Why It Started',
    body: 'Most college clubs stop at slide decks. AWS SBG @ RMDSTIC began so students in Pune could deploy real cloud infrastructure, ship side projects, and learn by breaking and fixing things together.',
  },
  {
    title: 'Founding Chapter Identity',
    body: 'As the founding AWS Student Build Guild chapter at RMD Sinhgad School of Engineering (RMDSTIC), our first cohort sets the culture: curious, practical, open-source friendly, and peer-led.',
  },
  {
    title: 'What Builders Gain',
    body: 'Guided AWS fundamentals, hands-on architecture labs, hackathon teams, portfolio-ready deployed projects, certification study jams, and direct interaction with cloud practitioners.',
  },
] as const;

export const TRACKS: TrackItem[] = [
  {
    id: 'cloud-aws',
    title: 'Cloud Computing & AWS',
    subtitle: 'Core Infrastructure & Serverless',
    description: 'Master IAM, VPC, EC2, S3, Lambda, API Gateway, and DynamoDB through live sandboxes and architecture breakdowns.',
    icon: 'cloud',
    accent: 'from-amber-500/25 to-orange-500/10 border-amber-500/30 text-amber-300',
    highlights: ['Foundational AWS Labs', 'Well-Architected Patterns', 'Cost-Safe Free Tier Builds'],
  },
  {
    id: 'ai-emerging',
    title: 'AI & Emerging Tech',
    subtitle: 'GenAI, ML Ops & Applied Systems',
    description: 'Explore Amazon Bedrock, RAG pipelines, prompt engineering, computer vision, and responsible AI workflows built by students.',
    icon: 'sparkles',
    accent: 'from-sky-500/25 to-cyan-500/10 border-sky-500/30 text-sky-300',
    highlights: ['Applied GenAI Demos', 'ML Deployment Basics', 'Cloud + AI Mini-Sprints'],
  },
  {
    id: 'workshops',
    title: 'Technical Workshops',
    subtitle: 'Build-Along Campus Sessions',
    description: 'Zero-fluff, laptop-open labs where every attendee ships a working endpoint, static site, CI/CD pipeline, or container by session end.',
    icon: 'wrench',
    accent: 'from-emerald-500/25 to-teal-500/10 border-emerald-500/30 text-emerald-300',
    highlights: ['Step-by-Step Guided Labs', 'Peer Mentors in Room', 'Take-Home Repos'],
  },
  {
    id: 'hackathons',
    title: 'Hackathons & Technical Challenges',
    subtitle: 'Ship Under Real Constraints',
    description: 'Weekend sprints, architecture design challenges, capture-the-flag cloud quests, and inter-college demo days.',
    icon: 'trophy',
    accent: 'from-purple-500/25 to-indigo-500/10 border-purple-500/30 text-purple-300',
    highlights: ['Team Matchmaking', 'Mentor Checkpoints', 'Live Demo Judging'],
  },
  {
    id: 'projects',
    title: 'Project Development',
    subtitle: 'Real Repos, Real Users',
    description: 'Small cross-functional squads turn campus problems into deployed open-source apps with real Git workflows, testing, and CI/CD.',
    icon: 'code',
    accent: 'from-amber-500/20 to-sky-500/10 border-amber-400/30 text-amber-200',
    highlights: ['Code Reviews & PRs', 'Automated Pipelines', 'Portfolio Case Studies'],
  },
  {
    id: 'expert-sessions',
    title: 'Expert Sessions & Industry Interaction',
    subtitle: 'Practitioners & Career Stories',
    description: 'Candid AMAs, architecture teardowns, and resume/interview clinics with AWS Community Builders, engineers, and alumni.',
    icon: 'mic',
    accent: 'from-rose-500/25 to-orange-500/10 border-rose-500/30 text-rose-300',
    highlights: ['Real Production Stories', 'Certification Guidance', 'Open Q&A Clinics'],
  },
  {
    id: 'community',
    title: 'Community Building & Collaboration',
    subtitle: 'Builders Helping Builders',
    description: 'Peer study circles, beginner-friendly onboarding, cross-branch collaboration, and Pune-wide developer ecosystem connections.',
    icon: 'users',
    accent: 'from-cyan-500/25 to-indigo-500/10 border-cyan-500/30 text-cyan-300',
    highlights: ['Study Jams & Show-and-Tell', 'Cross-Year Mentorship', 'Inclusive Onboarding'],
  },
];

export const FEATURED_EVENTS: EventItem[] = [
  {
    id: 'launch-day',
    title: 'AWS SBG @ RMDSTIC — Founding Chapter Kickoff',
    date: 'Announcing Soon',
    time: 'TBA • Campus Auditorium',
    location: 'RMDSTIC, Warje, Pune',
    status: 'upcoming',
    category: 'Launch Event',
    description: 'Meet the founding team, explore the 7 builder tracks, and kick off our first hands-on cloud roadmap together.',
    details: [
      'Overview of AWS Student Build Guild tracks and semester calendar',
      'Live mini-demo: deploying a student portfolio on cloud infrastructure',
      'Open call for core contributors, speakers, and project squads',
    ],
    bannerGradient: 'from-amber-500/30 via-orange-600/15 to-slate-900',
  },
  {
    id: 'cloud-101-lab',
    title: 'Hands-on Lab: Your First Serverless API on AWS',
    date: 'Coming This Semester',
    time: '2 Hours • Bring Your Laptop',
    location: 'RMDSTIC Computer Lab',
    status: 'upcoming',
    category: 'Workshop',
    description: 'Go from zero to a live Lambda + API Gateway endpoint with clean IAM guardrails and billing alerts set up first.',
    details: [
      'Setting up safe AWS free-tier accounts and budget alerts',
      'Building and testing a simple REST endpoint with Lambda',
      'Troubleshooting logs and reading CloudWatch metrics',
    ],
    bannerGradient: 'from-sky-500/30 via-cyan-600/15 to-slate-900',
  },
  {
    id: 'genai-sprint',
    title: 'Builder Sprint: AI & Cloud Prototyping Jam',
    date: 'Dates TBA',
    time: 'Half-Day Sprint',
    location: 'RMDSTIC Innovation Hub',
    status: 'upcoming',
    category: 'Challenge',
    description: 'Form a small squad, pick a real campus problem, and pitch a working prototype before the timer hits zero.',
    details: [
      'Rapid problem framing and architecture sketching',
      'Mentor office hours covering cloud hosting and AI APIs',
      '5-minute live demos with peer feedback',
    ],
    bannerGradient: 'from-indigo-500/30 via-purple-600/15 to-slate-900',
  },
  {
    id: 'founding-planning-sync',
    title: 'Founding Core Strategy & Track Design Session',
    date: 'Preview Archive',
    time: 'Completed Internally',
    location: 'RMDSTIC, Pune',
    status: 'past',
    category: 'Community',
    description: 'Initial founding blueprint aligning the 7 tracks, student-first learning culture, and open-source project standards.',
    details: [
      'Defined the 7 builder tracks and hands-on session format',
      'Established transparent community norms and verified-stats policy',
      'Mapped initial semester workshops and certification study circles',
    ],
    bannerGradient: 'from-emerald-500/25 via-teal-600/10 to-slate-900',
  },
];

export const LEARNING_HUB: LearningItem[] = [
  {
    id: 'aws-fundamentals',
    title: 'AWS Fundamentals',
    category: 'Start Here',
    level: 'Beginner',
    duration: 'Self-paced Guide',
    description: 'Account safety, IAM least privilege, regions vs. AZs, billing alarms, and navigating the AWS Console with confidence.',
    topics: ['IAM & Roles', 'Billing Alarms', 'Global Infrastructure', 'CLI Setup'],
  },
  {
    id: 'cloud-roadmaps',
    title: 'Cloud Roadmaps',
    category: 'Guided Paths',
    level: 'Beginner',
    duration: '3 Semester Tracks',
    description: 'Clear step-by-step progression from Linux & Git fundamentals to Cloud Practitioner, Solutions Architect, and DevOps.',
    topics: ['Linux & Networking', 'Git & CI/CD', 'Containers', 'IaC Basics'],
  },
  {
    id: 'technical-tutorials',
    title: 'Technical Tutorials',
    category: 'Hands-on',
    level: 'Intermediate',
    duration: 'Lab Walkthroughs',
    description: 'Bite-sized, reproducible tutorials written by student builders so you can deploy working apps without getting stuck.',
    topics: ['Static Hosting + CDN', 'Serverless APIs', 'GitHub Actions', 'Monitoring'],
  },
  {
    id: 'aws-services',
    title: 'AWS Service Explanations',
    category: 'Field Notes',
    level: 'Intermediate',
    duration: 'Visual Cheatsheets',
    description: 'Plain-English breakdowns of when to pick EC2 vs. Lambda vs. ECS, S3 vs. EBS, and DynamoDB vs. RDS.',
    topics: ['Compute Choices', 'Storage Tiers', 'Database Trade-offs', 'Networking'],
  },
  {
    id: 'certifications',
    title: 'Certification Resources',
    category: 'Study Jams',
    level: 'Builder',
    duration: 'Exam Prep Notes',
    description: 'Curated study checklists, official AWS Skill Builder paths, practice habits, and peer study-jam schedules.',
    topics: ['Cloud Practitioner', 'Solutions Architect', 'AI Practitioner', 'Study Tips'],
  },
];

export const STUDENT_PROJECTS: ProjectItem[] = [
  {
    id: 'campus-cloud-starter',
    name: 'Campus Cloud Starter Kit',
    category: 'Cloud',
    description: 'A starter template with budget guardrails, IAM policies, and a simple serverless API blueprint for first-time builders.',
    tech: ['AWS Lambda', 'IAM', 'TypeScript', 'IaC'],
    builders: 'Founding Guild • Open Squad',
    gradient: 'from-amber-500/25 via-orange-500/10 to-slate-900',
  },
  {
    id: 'notes-rag-helper',
    name: 'Study Notes Q&A Prototype',
    category: 'AI/ML',
    description: 'Concept project exploring document chunking and citation-backed answers over semester syllabus PDFs.',
    tech: ['Python', 'Embeddings', 'FastAPI', 'Vector DB'],
    builders: 'AI Track • Concept Preview',
    gradient: 'from-sky-500/25 via-blue-500/10 to-slate-900',
  },
  {
    id: 'sbg-chapter-portal',
    name: 'AWS SBG @ RMDSTIC Web Platform',
    category: 'Web',
    description: 'This very community portal — built with React, TypeScript, Tailwind CSS, native dialogs, and automated CI/CD.',
    tech: ['React 19', 'TypeScript', 'Tailwind v4', 'GitHub Actions'],
    builders: 'Web & Platform Squad',
    gradient: 'from-emerald-500/25 via-cyan-500/10 to-slate-900',
  },
  {
    id: 'ci-template-pack',
    name: 'Student CI/CD Workflow Pack',
    category: 'DevOps',
    description: 'Reusable GitHub Actions checks for linting, testing, and clean branch promotion designed for college project teams.',
    tech: ['GitHub Actions', 'Vitest', 'Docker', 'PowerShell'],
    builders: 'DevOps Track • Concept Preview',
    gradient: 'from-purple-500/25 via-indigo-500/10 to-slate-900',
  },
];

export const CHAPTER_ROLES: ChapterRole[] = [
  {
    id: 'chapter-lead',
    name: 'Founding Chapter Lead',
    role: 'Lead & Vision',
    team: 'Chapter Leadership',
    focus: 'Sets builder culture, tracks, partnerships, and chapter roadmap.',
    initials: 'CL',
    accent: 'from-amber-500 to-orange-500',
  },
  {
    id: 'core-leadership',
    name: 'Core Leadership Team',
    role: 'Operations & Growth',
    team: 'Core Team',
    focus: 'Coordinates workshops, speaker outreach, event logistics, and community health.',
    initials: 'CT',
    accent: 'from-sky-500 to-cyan-500',
  },
  {
    id: 'functional-teams',
    name: 'Functional Builder Teams',
    role: 'Cloud • AI • Web • Design • Media',
    team: 'Specialist Squads',
    focus: 'Hands-on squads owning labs, project repos, visual identity, and storytelling.',
    initials: 'FT',
    accent: 'from-indigo-500 to-purple-500',
  },
  {
    id: 'community-members',
    name: 'Student Builders',
    role: 'Open Community',
    team: 'All Years & Branches',
    focus: 'Anyone curious enough to open a terminal, ask a question, and ship something real.',
    initials: 'SB',
    accent: 'from-emerald-500 to-teal-500',
  },
];

export const FOOTER_LINKS = {
  quick: [
    { label: 'About AWS SBG', href: '#about' },
    { label: '7 Builder Tracks', href: '#tracks' },
    { label: 'Featured Events', href: '#events' },
    { label: 'Learning Hub', href: '#learning' },
    { label: 'Project Showcase', href: '#projects' },
    { label: 'Meet Our Chapter', href: '#chapter' },
  ],
  socials: [
    { label: 'Instagram', href: '#join', handle: 'Official link coming soon' },
    { label: 'LinkedIn', href: '#join', handle: 'Official link coming soon' },
    { label: 'GitHub', href: 'https://github.com/Omkar-Pawar-dev', handle: 'GitHub Org' },
    { label: 'WhatsApp Community', href: '#join', handle: 'Invite opens on launch' },
  ],
  external: [
    { label: 'RMDSTIC College Website', href: 'https://rmdstic.sinhgad.edu/' },
    { label: 'AWS Community Builders', href: 'https://aws.amazon.com/developer/community/community-builders/' },
    { label: 'AWS Skill Builder', href: 'https://skillbuilder.aws/' },
    { label: 'AWS Educate', href: 'https://aws.amazon.com/education/awseducate/' },
  ],
};
