export const links = {
  email: 'yburianov@gmail.com',
  github: 'https://github.com/Ari5t',
  linkedin: 'https://linkedin.com/in/ari5t',
};

export const caseIds = ['api', 'speed', 'widgets', 'chat', 'migration', 'side', 'deploy'] as const;
export type CaseId = (typeof caseIds)[number];

export const roles = ['fullstack', 'frontend', 'backend'] as const;
export type Role = (typeof roles)[number];

// Path of each version under a language root: '/', '/frontend/', '/backend/' (and the same under '/uk/').
export const rolePath = (role: Role, lang: 'en' | 'uk') => `${lang === 'uk' ? '/uk/' : '/'}${role === 'fullstack' ? '' : `${role}/`}`;

export const caseOrder: Record<Role, readonly CaseId[]> = {
  fullstack: caseIds,
  frontend: ['speed', 'widgets', 'side', 'chat', 'api', 'deploy', 'migration'],
  backend: ['api', 'migration', 'chat', 'deploy', 'widgets', 'speed', 'side'],
};

export const stacks: Record<CaseId, string> = {
  api: 'Node.js · Express · MySQL · Prisma · Jest',
  speed: 'Laravel · Blade · HTML · SCSS · JavaScript · Vite',
  widgets: 'TypeScript · Laravel · Webhooks · Queues',
  chat: 'Node.js · Socket.io · MongoDB · Redis · JWT',
  migration: 'MongoDB · Node.js',
  side: 'React Native (Expo) · Next.js (SSR) · MySQL · JWT',
  deploy: 'GitHub Actions · Azure',
};
