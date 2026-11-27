import type { Dict } from './en';
import type { Role } from '../data';

// What the frontend and backend versions change compared with the full-stack text (taken from the matching CV).
type Override = {
  title: string;
  description: string;
  kicker: string;
  headline: string;
  lead: string;
  results: Pick<Dict['results'], 'items' | 'figures'>;
  skills: Dict['skills']['rows'];
  experience: string[][];
};

const ai = 'Claude Code (custom skills, subagents) · GitHub Copilot';

const en: Record<'frontend' | 'backend', Override> = {
  frontend: {
    title: 'Yaroslav Burianov, Frontend Developer',
    description: 'Frontend-focused developer with 4+ years of commercial full-stack experience: React, TypeScript, Redux, web performance. Raised mobile PageSpeed from ~50 to 100 and cut bundle size ~10×.',
    kicker: 'Yaroslav Burianov, frontend developer',
    headline: 'I build interfaces that stay fast as products grow',
    lead: '4+ years of React and TypeScript in production, from widgets to mobile apps.',
    results: {
      items: [
        ['Mobile PageSpeed', 'was ~50'],
        ['Smaller bundle', 'code splitting, lazy CSS'],
        ['Platforms', 'embeddable widgets, one API'],
        ['React/Redux clients', 'real-time support chat'],
      ],
      figures: [['', 50, 100, ''], ['~', 1, 10, '×'], ['', 1, 8, ''], ['', 1, 3, '']],
    },
    skills: [
      ['Core', 'React · TypeScript · Redux (RTK) · Web Performance'],
      ['Frontend', 'JavaScript · Next.js (SSR) · React Native (Expo) · MUI · HTML · CSS/SCSS · Vite · Jest'],
      ['Integrations', 'Embeddable widgets · Chrome extensions · Shopify (Liquid) · WordPress · Wix · Webflow'],
      ['Backend and delivery', 'Node.js · Express · REST API · WebSocket · JWT · GitHub Actions · Docker'],
      ['AI-assisted development', ai],
    ],
    experience: [
      [
        'Raised mobile PageSpeed of the main site from ~50 to 100 and cut bundle size ~10× with Vite code splitting, lazy CSS, preloading and CLS fixes; also improved Accessibility, Best Practices and SEO scores and added a sitemap.',
        'Built an embeddable review-widget suite for 8 platforms (WordPress, WooCommerce, Shopify, Wix, Webflow, Joomla, Zapier, Make) on one widget API with shared templates and themes, using TypeScript/React, PHP and Liquid.',
        'Ported the company website to a React Native (Expo) app and published it on Google Play and the App Store.',
        'Built a Chrome extension that pulls reviews from the company API and displays them on the website.',
        'Built a B2B analytics dashboard for business owners as a Next.js SSR app with MySQL and JWT.',
        'Use Claude Code daily with custom skills and subagents, writing architecture and tests first.',
      ],
      [
        'Built the React/TypeScript/MUI admin panel the content team used to create all courses, lessons and questions without developer help; shipped the improvements they requested.',
        'Sped up core learner flows by optimising the API behind them: worst-case response time from ~20 s to ~1 s.',
      ],
      [
        'Built three React/Redux clients for a real-time support chat: embeddable customer widget, writer interface and agent dashboard.',
        'Rewrote the chat service behind them on Node.js, Express and Socket.io with JWT auth, serving ~200 concurrent users.',
      ],
    ],
  },
  backend: {
    title: 'Yaroslav Burianov, Backend Developer',
    description: 'Backend-focused developer with 4+ years of commercial full-stack experience: Node.js, TypeScript, MySQL, MongoDB. Cut worst-case API response time from ~20 s to ~1 s.',
    kicker: 'Yaroslav Burianov, backend developer',
    headline: 'I build APIs that stay fast as data grows',
    lead: '4+ years of Node.js, TypeScript, MySQL and MongoDB in production.',
    results: {
      items: [
        ['API response time', 'was ~20 s'],
        ['Records migrated', 'no loss, no duplicates'],
        ['Deploys', 'were up to 1 hour'],
        ['Concurrent users', 'support chat on WebSockets'],
      ],
      figures: [['~', 20, 1, ' s'], ['', 0, 1, 'M+'], ['~', 60, 10, ' min'], ['~', 0, 200, '']],
    },
    skills: [
      ['Core', 'Node.js · TypeScript · MySQL · MongoDB'],
      ['Backend', 'Express · NestJS* · PHP (Laravel) · REST API · WebSocket (Socket.io) · JWT · Prisma · Jest'],
      ['Data and messaging', 'Redis · Beanstalkd · RabbitMQ · MQTT · Firebase'],
      ['Cloud and DevOps', 'Docker · GitHub Actions (CI/CD) · Azure · DigitalOcean · PM2'],
      ['AI-assisted development', ai],
    ],
    experience: [
      [
        'Built the Zapier integration end to end (TypeScript app; Laravel backend with API keys, webhooks, queues and tests) and a Shopify webhook for reliable review delivery.',
        'Designed the single widget API behind embeddable review widgets on 8 platforms (Shopify, WordPress, Wix, Webflow and others), with shared templates and per-platform releases.',
        'Use Claude Code daily with custom skills and subagents, writing architecture and tests first.',
      ],
      [
        'Cut worst-case response time of 10+ endpoints from up to ~20 s to ~1 s by rewriting MySQL queries and Prisma data access in the Node.js/Express API, covered by Jest tests.',
        'Migrated production from DigitalOcean to Azure: containerised the Node.js API with Docker, handled the DNS and SSL cutover, and built GitHub Actions CI/CD that cut deploys from up to 1 hour to ~10 minutes.',
        'Set up push notifications from the backend via Firebase for a learning app with 10K+ Google Play installs, and used Firebase to monitor production errors.',
      ],
      [
        'Rewrote the support chat service on Node.js, Express, Socket.io and MongoDB with JWT auth and role-based access, serving ~200 concurrent users; scaled WebSockets with a Redis adapter.',
        'Migrated 1M+ legacy MongoDB records with idempotent scripts: no data loss or duplicates, ~1 h cutover.',
        'Compared Kafka, RabbitMQ and Beanstalkd for agent assignment, built and tested RabbitMQ (over MQTT) and Beanstalkd versions on real cases, and shipped Beanstalkd as the simplest fit.',
      ],
    ],
  },
};

const uk: Record<'frontend' | 'backend', Override> = {
  frontend: {
    title: 'Ярослав Бур’янов, Frontend розробник',
    description: 'Frontend розробник із 4+ роками комерційного full-stack досвіду: React, TypeScript, Redux, швидкодія вебу. Підняв mobile PageSpeed з ~50 до 100 і зменшив бандл у ~10×.',
    kicker: 'Ярослав Бур’янов, frontend розробник',
    headline: 'Я створюю інтерфейси, що не гальмують із ростом',
    lead: '4+ роки з React і TypeScript у продакшені, від віджетів до мобільних застосунків.',
    results: {
      items: [
        ['Mobile PageSpeed', 'було ~50'],
        ['Менший бандл', 'code splitting, lazy CSS'],
        ['Платформ', 'вбудовувані віджети, один API'],
        ['Клієнти на React/Redux', 'чат підтримки в реальному часі'],
      ],
      figures: [['', 50, 100, ''], ['~', 1, 10, '×'], ['', 1, 8, ''], ['', 1, 3, '']],
    },
    skills: [
      ['Основне', 'React · TypeScript · Redux (RTK) · Web Performance'],
      ['Frontend', 'JavaScript · Next.js (SSR) · React Native (Expo) · MUI · HTML · CSS/SCSS · Vite · Jest'],
      ['Інтеграції', 'Вбудовувані віджети · Chrome extensions · Shopify (Liquid) · WordPress · Wix · Webflow'],
      ['Backend і доставка', 'Node.js · Express · REST API · WebSocket · JWT · GitHub Actions · Docker'],
      ['Розробка з AI', ai],
    ],
    experience: [
      [
        'Підняв mobile PageSpeed основного сайту з ~50 до 100 і зменшив бандл у ~10× завдяки code splitting у Vite, lazy CSS, preloading і виправленню CLS; також покращив оцінки Accessibility, Best Practices і SEO та додав sitemap.',
        'Створив набір вбудовуваних віджетів відгуків для 8 платформ (WordPress, WooCommerce, Shopify, Wix, Webflow, Joomla, Zapier, Make) на одному API віджетів зі спільними шаблонами й темами, на TypeScript/React, PHP і Liquid.',
        'Переніс сайт компанії в застосунок на React Native (Expo) і опублікував його в Google Play та App Store.',
        'Створив розширення Chrome, яке бере відгуки з API компанії й показує їх на сайті.',
        'Створив B2B-панель аналітики для власників бізнесу на Next.js SSR з MySQL і JWT.',
        'Щодня працюю з Claude Code із власними skills і субагентами: спершу архітектура й тести.',
      ],
      [
        'Створив адмін-панель на React/TypeScript/MUI, у якій команда контенту без допомоги розробників створювала всі курси, уроки й питання; впровадив покращення, які вони просили.',
        'Пришвидшив основні сценарії навчання, оптимізувавши API за ними: найгірший час відповіді з ~20 с до ~1 с.',
      ],
      [
        'Створив три клієнти на React/Redux для чату підтримки в реальному часі: вбудовуваний віджет для клієнтів, інтерфейс для авторів і панель для агентів.',
        'Переписав сервіс чату за ними на Node.js, Express і Socket.io з JWT-автентифікацією (~200 одночасних користувачів).',
      ],
    ],
  },
  backend: {
    title: 'Ярослав Бур’янов, Backend розробник',
    description: 'Backend розробник із 4+ роками комерційного full-stack досвіду: Node.js, TypeScript, MySQL, MongoDB. Скоротив найгірший час відповіді API з ~20 с до ~1 с.',
    kicker: 'Ярослав Бур’янов, backend розробник',
    headline: 'Я створюю API, що не гальмують із ростом даних',
    lead: '4+ роки з Node.js, TypeScript, MySQL і MongoDB у продакшені.',
    results: {
      items: [
        ['Час відповіді API', 'було ~20 с'],
        ['Записів перенесено', 'без втрат і дублікатів'],
        ['Деплой', 'тривав до 1 години'],
        ['Одночасних користувачів', 'чат підтримки на WebSocket'],
      ],
      figures: [['~', 20, 1, ' с'], ['', 0, 1, 'M+'], ['~', 60, 10, ' хв'], ['~', 0, 200, '']],
    },
    skills: [
      ['Основне', 'Node.js · TypeScript · MySQL · MongoDB'],
      ['Backend', 'Express · NestJS* · PHP (Laravel) · REST API · WebSocket (Socket.io) · JWT · Prisma · Jest'],
      ['Дані й черги', 'Redis · Beanstalkd · RabbitMQ · MQTT · Firebase'],
      ['Хмара й DevOps', 'Docker · GitHub Actions (CI/CD) · Azure · DigitalOcean · PM2'],
      ['Розробка з AI', ai],
    ],
    experience: [
      [
        'Зробив інтеграцію із Zapier від початку до кінця (застосунок на TypeScript; backend на Laravel з API-ключами, вебхуками, чергами й тестами) та вебхук Shopify для надійної доставки відгуків.',
        'Спроєктував єдиний API віджетів для вбудовуваних віджетів відгуків на 8 платформах (Shopify, WordPress, Wix, Webflow та інших) зі спільними шаблонами й окремими релізами для кожної платформи.',
        'Щодня працюю з Claude Code із власними skills і субагентами: спершу архітектура й тести.',
      ],
      [
        'Скоротив найгірший час відповіді 10+ ендпоінтів з ~20 с до ~1 с: переписав MySQL-запити та доступ до даних через Prisma в Node.js/Express API, покрив тестами Jest.',
        'Переніс продакшн із DigitalOcean на Azure: контейнеризував Node.js API у Docker, провів перемикання DNS і SSL та налаштував CI/CD у GitHub Actions, що скоротило деплой з 1 години до ~10 хвилин.',
        'Налаштував push-сповіщення з backend через Firebase для навчального застосунку з 10K+ встановлень у Google Play і використовував Firebase для моніторингу помилок у продакшні.',
      ],
      [
        'Переписав сервіс чату підтримки на Node.js, Express, Socket.io та MongoDB з JWT-автентифікацією й рольовим доступом (~200 одночасних користувачів); масштабував WebSocket через Redis adapter.',
        'Переніс 1M+ старих записів MongoDB ідемпотентними скриптами: без втрат і дублікатів, перемикання ~1 год.',
        'Порівняв Kafka, RabbitMQ та Beanstalkd для призначення агентів, зібрав і протестував на реальних кейсах версії на RabbitMQ (через MQTT) і Beanstalkd, випустив Beanstalkd як найпростіше рішення.',
      ],
    ],
  },
};

// The full-stack dictionary with one version's texts swapped in.
export function withRole(t: Dict, role: Role): Dict {
  if (role === 'fullstack') return t;
  const o = (t.lang === 'uk' ? uk : en)[role];
  return {
    ...t,
    title: o.title,
    description: o.description,
    hero: { ...t.hero, kicker: o.kicker, headline: o.headline, lead: o.lead },
    results: { ...t.results, ...o.results },
    skills: { ...t.skills, rows: o.skills },
    experience: { ...t.experience, items: t.experience.items.map((job, i) => ({ ...job, points: o.experience[i]! })) },
  };
}
