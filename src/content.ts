// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file only.
//  Photos go in /public/photos (paths below are relative to /public).
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Arulmozhi Karunagaran',
  short: 'Arulmozhi',
  initials: 'AK',
  role: 'Senior Software Engineer',
  roles: [
    'AI-Augmented Development',
    'Backend · Spring Boot & Node.js',
    'Full-Stack · Angular',
    'Multi-Tenant SaaS Systems',
    'Campus-to-Corporate Mentor',
    'Content Creator',
  ],
  tagline: 'I build AI-augmented platforms, and help students make the jump from campus to corporate.',
  about:
    'Senior engineer at TrusTrace, a B2B SaaS platform for supply chain transparency. I work across Spring Boot, Node.js, MongoDB and Angular, and over the last year I moved our SDLC to AI-augmented development: a dev agent used by 80 engineers, AI document extraction in production, and multi-tenant architecture that isolates every customer by design.',
  location: '', // e.g. 'Coimbatore, India'. Empty hides the tag on the photo
  email: 'arulmozhi.aka@gmail.com',
  linkedin: 'https://www.linkedin.com/in/arulmozhi-k',
  github: '', // TODO: add your profile URL, or leave empty so the link is hidden (not github.com)
  instagram: 'https://www.instagram.com/growwith.paviarul/', // empty hides the buttons
  instagramHandle: 'growwith.paviarul',
  youtube: '', // TODO: e.g. 'https://www.youtube.com/@<handle>'. Empty hides the button
  resume: 'arulmozhi-karunagaran.pdf', // drop the PDF at /public/arulmozhi-karunagaran.pdf
  photo: 'photos/profile.jpg', // portrait, ~800×1000
  availability: 'Open to Senior Engineering Roles',
}

export const stats = [
  { prefix: '', value: 3, suffix: '+', label: 'Years in production' },
  { prefix: '~', value: 70, suffix: '%', label: 'Shorter feature cycles' },
  { prefix: '', value: 80, suffix: '', label: 'Engineers using my AI agent' },
  { prefix: 'Top ', value: 5, suffix: '%', label: 'Company-wide rating, FY2025' },
]

export type IconName =
  | 'server' | 'cloud' | 'layers' | 'cpu' | 'mic' | 'users'
  | 'briefcase' | 'target' | 'spark' | 'chat' | 'file' | 'cap'

export const expertise: { icon: IconName; title: string; text: string }[] = [
  { icon: 'cpu', title: 'AI-Augmented SDLC', text: 'Dev agents and LLM pipelines that write, test and review code in production.' },
  { icon: 'server', title: 'Backend Platforms', text: 'Spring Boot and Node.js services, queues and workers built for peak load.' },
  { icon: 'layers', title: 'Multi-Tenant SaaS', text: 'Tenant isolation enforced at the architecture layer, not in each query.' },
  { icon: 'cloud', title: 'Cloud & Data', text: 'AWS S3/SQS, MongoDB Atlas and Elasticsearch for search and reporting.' },
  { icon: 'users', title: 'Engineering Practice', text: 'PR review standards, production RCAs and backend hiring panels.' },
  { icon: 'mic', title: 'Knowledge Sharing', text: 'Conference talks, Angular sessions and AI workflow coaching.' },
]

// Ordered by what recruiters scan for first: languages → frameworks → data → AI → cloud → tooling
export const stack = [
  'Java', 'TypeScript', 'JavaScript',
  'Spring Boot', 'Node.js', 'Angular',
  'MongoDB Atlas', 'Elasticsearch',
  'OpenAI API', 'Azure Document Intelligence',
  'AWS S3 · SQS', 'ETCD',
  'Jenkins', 'Git', 'SonarQube', 'ESLint', 'Pendo',
]

export const experience = [
  {
    period: 'Apr 2026 - Present',
    title: 'Senior Software Engineer',
    org: 'TrusTrace',
    points: [
      'Built a Dev SDLC Agent that turns a Jira story into code, tests and a PR; ~70% shorter feature cycles across 80 engineers',
      'Shipped AI document extraction (Azure Document Intelligence + OpenAI) for 1,000+ certificates per cycle; ~85% higher accuracy than rule-based parsing',
      'Migrated self-hosted MongoDB to Atlas with Atlas Search; ~50% lower query latency',
      'Moved ingestion to queue-backed workers; ~40% fewer bottlenecks at peak load',
    ],
  },
  {
    period: 'Jun 2023 - Mar 2026',
    title: 'Software Engineer',
    org: 'TrusTrace',
    points: [
      'Designed platform-wide multi-tenancy in Spring Boot + MongoDB, blocking cross-tenant access by default',
      'Built fault-tolerant reporting from Elasticsearch to S3 via SQS with dead-letter queues; zero data loss',
      'Added config auto-refresh with ETCD and MongoDB change streams; ~70% less deployment downtime',
      'Led the Pendo product-analytics rollout, production RCAs and team PR review standards',
    ],
  },
  {
    period: 'Aug 2022 - May 2023',
    title: 'Software Engineer Intern',
    org: 'TrusTrace',
    points: [
      'Shipped full-stack features alongside senior engineers',
      'Worked in Agile Scrum with Git branching and PR-based reviews',
    ],
  },
]

export const achievements = [
  'Rated Outstanding: top 5% company-wide, FY2025',
  'Promoted to Senior Software Engineer within 3 years of joining as an intern',
  'Introduced structured AI-assisted development to the engineering org',
  'Sole backend owner of the platform’s customer data migration module',
  'Member of the backend hiring panel',
]

export const projects = [
  {
    title: 'Dev SDLC Agent',
    text: 'Reads a Jira story, writes the code and tests, raises the PR and runs SonarQube and ESLint before review. Used by 80 engineers; ~70% shorter feature cycles.',
    tags: ['Node.js', 'OpenAI API', 'GitHub API', 'Jira API'],
    link: '',
  },
  {
    title: 'AI Document Extraction',
    text: 'Transaction-certificate PDFs go through Azure Document Intelligence, then OpenAI with prompts built per document type. 1,000+ documents per cycle, ~85% more accurate than rules.',
    tags: ['Spring Boot', 'Node.js', 'Azure DI', 'OpenAI'],
    link: '',
  },
  {
    title: 'Multi-Tenancy Architecture',
    text: 'Query interceptors apply a tenant filter to every CRUD operation, so cross-tenant API access is blocked by the architecture rather than by each developer.',
    tags: ['Spring Boot', 'MongoDB', 'Query Interceptors'],
    link: '',
  },
]

// Mentoring: college sessions, workshops, webinars and the Instagram / YouTube channel
export const mentoring = {
  title: 'Campus to Corporate',
  line: 'Workshops, webinars and seminars that get final-year students and job seekers ready for their first tech job.',
  stats: [
    { prefix: '', value: 20, suffix: '+', label: 'Colleges visited' },
    { prefix: '', value: 40, suffix: '+', label: 'Sessions run' },
    { prefix: '', value: 5, suffix: 'K+', label: 'Students reached' },
    { prefix: '', value: 4, suffix: 'K+', label: 'Instagram followers' },
  ],
  topics: [
    { icon: 'briefcase', title: 'Getting job-ready', text: 'What to learn and build in your final year.' },
    { icon: 'server', title: 'Inside a real job', text: 'How day-to-day engineering work actually looks.' },
    { icon: 'target', title: 'Interview prep', text: 'Technical rounds, projects and HR, done right.' },
    { icon: 'chat', title: 'How hiring has changed', text: 'What interviews test today, and why.' },
    { icon: 'spark', title: 'AI and your career', text: 'How AI is reshaping tech roles, and how to keep up.' },
    { icon: 'file', title: 'Resume & profile', text: 'Resumes, LinkedIn and GitHub that get shortlisted.' },
  ] as { icon: IconName; title: string; text: string }[],
  channel: {
    by: 'Pavi & Arul · Growth Mentors',
    line: 'Campus to corporate, from an engineer who sits on hiring panels.',
    gets: [
      'Honest placement and interview advice',
      'A look inside real tech jobs',
      'Where AI is taking the industry',
      'Answers to your career questions',
    ],
  },
  invite: 'Invite me to your college',
  inviteSubject: 'Campus to Corporate session at our college',
}

// Conferences, seminars, college sessions. Drop photos in /public/photos.
// Missing photos show a styled placeholder, so the layout never breaks.
// Events, each shown as a small stack of photos (no enlarged view, by design).
// Shown as a bento mosaic: `tile` sets the event's size in the grid (big = 2x2, wide = 2x1,
// small = 1x1); keep the total at 12 cells so rows stay full. `pos` picks which part of a
// photo stays visible when it's cropped, or `fit: 'contain'` shows the whole photo uncropped;
// `year` can be left empty.
export type EventKind = 'Workshop' | 'Meetup' | 'Webinar' | 'Conference' | 'Milestone'
export const events: {
  kind: EventKind
  tile: 'big' | 'wide' | 'small'
  title: string
  place: string
  year: string
  photos: { src: string; pos?: string; fit?: 'contain' }[]
}[] = [
  {
    kind: 'Workshop', tile: 'big', title: 'Campus to Corporate', place: 'Erode Sengunthar Engineering College', year: '', // TODO: year
    photos: [{ src: 'photos/esec-2.jpg' }, { src: 'photos/esec-1.jpg' }, { src: 'photos/esec-3.jpg' }, { src: 'photos/esec-4.jpg' }, { src: 'photos/esec-5.jpg' }],
  },
  {
    kind: 'Meetup', tile: 'wide', title: 'Mentoring circle', place: 'Coimbatore', year: '', // TODO: organiser / year
    photos: [{ src: 'photos/circle-1.jpg', pos: '30% 70%' }, { src: 'photos/circle-2.jpg' }],
  },
  {
    kind: 'Workshop', tile: 'small', title: 'Student workshop', place: '', year: '', // TODO: where / topic / year
    photos: [{ src: 'photos/workshop-1.jpg' }],
  },
  {
    kind: 'Webinar', tile: 'small', title: 'Campus to Corporate, online', place: 'Google Meet', year: '', // TODO: topic / year
    photos: [{ src: 'photos/webinar-1.jpg', fit: 'contain' }],
  },
  {
    kind: 'Conference', tile: 'wide', title: 'ngIndia', place: 'Gurgaon · Technical delegate', year: '2024',
    photos: [{ src: 'photos/ngindia-2.jpg' }, { src: 'photos/ngindia-1.jpg', pos: '50% 30%' }],
  },
  {
    kind: 'Conference', tile: 'wide', title: 'Thoughtworks XConf', place: 'Technical delegate', year: '2024', // TODO: city
    photos: [{ src: 'photos/xconf-1.jpg', pos: '50% 45%' }, { src: 'photos/xconf-2.jpg', pos: '50% 40%' }],
  },
]

export const education = [
  {
    period: '2019 - 2023',
    title: 'B.E. Electronics & Communication · CGPA 8.8, Distinction',
    org: 'Bannari Amman Institute of Technology',
    note: 'Graduated First Class with Distinction, 2023',
    photos: [{ src: 'photos/grad-1.jpg', pos: '35% 50%' }, { src: 'photos/grad-2.jpg', pos: '50% 30%' }],
  },
]