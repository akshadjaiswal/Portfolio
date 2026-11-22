import { Project } from '../types';

// GitHub repository URLs to fetch projects from
export const GITHUB_PROJECT_REPOS = [
  'https://github.com/akshadjaiswal/git-history-visualizer',
  'https://github.com/akshadjaiswal/remind-well',
  'https://github.com/akshadjaiswal/dev-wrapped',
  'https://github.com/akshadjaiswal/excuse-generator-pro',
  'https://github.com/akshadjaiswal/glide-data-grid',
  'https://github.com/akshadjaiswal/devstart',
  'https://github.com/akshadjaiswal/explain-like-i-m-5',
  'https://github.com/akshadjaiswal/side-quest-hq',
  'https://github.com/akshadjaiswal/hot-takes-arena',
  'https://github.com/akshadjaiswal/json-craft',
  'https://github.com/akshadjaiswal/freebase',
];

// Fallback projects in case GitHub API fails
// These will be replaced by auto-fetched GitHub projects
export const FALLBACK_PROJECTS: Project[] = [
  {
    id: '10',
    slug: 'git-history-visualizer',
    title: 'Git History Visualizer',
    tagline: 'Transform GitHub repos into beautiful dashboards',
    description: 'Git History Visualizer is a Next.js web application that transforms GitHub repositories into beautiful, insightful dashboards. Visualize commit patterns, contributor activity, and repository metrics through an elegant pastel-colored interface.',
    fullDescription: 'Git History Visualizer is a Next.js web application that transforms GitHub repositories into beautiful, insightful dashboards. Visualize commit patterns, contributor activity, and repository metrics through an elegant pastel-colored interface.',
    thumbnail: '/images/projects/git-history-visualizer.png',
    technologies: ['Next.js', 'TypeScript', 'GitHub API', 'TailwindCSS', 'Recharts'],
    category: 'Web Development',
    featured: true,
    liveUrl: undefined,
    githubUrl: 'https://github.com/akshadjaiswal/git-history-visualizer',
    createdAt: '2026-01-19T00:00:00Z',
    images: ['/images/projects/git-history-visualizer.png'],
    autoFetched: false,
    githubStars: 0,
    githubForks: 0,
    freshBuild: true,
  },
  {
    id: '1',
    slug: 'remind-well',
    title: 'Remind Well',
    tagline: 'Smart reminder system for wellness tracking',
    description: 'A comprehensive wellness reminder application built with Next.js 16, Supabase, and AI-powered scheduling.',
    fullDescription: 'Remind Well is a modern wellness reminder system that helps users maintain healthy habits through intelligent notifications and tracking.',
    thumbnail: '/images/projects/remind-well.png',
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'TailwindCSS', 'React Query'],
    category: 'Web Development',
    featured: true,
    liveUrl: 'https://remind-well.vercel.app',
    githubUrl: 'https://github.com/akshadjaiswal/remind-well',
    createdAt: '2024-12-01T00:00:00Z',
    images: ['/images/projects/remind-well.png'],
    autoFetched: false,
    githubStars: 0,
    githubForks: 0,
  },
  {
    id: '2',
    slug: 'dev-wrapped',
    title: 'Dev Wrapped',
    tagline: 'Your yearly GitHub activity wrapped',
    description: 'Spotify Wrapped style visualization for your GitHub contributions and coding journey.',
    fullDescription: 'Dev Wrapped creates a beautiful year-in-review of your GitHub activity, showing your most used languages, top repositories, and contribution patterns.',
    thumbnail: '/images/projects/dev-wrapped.png',
    technologies: ['Next.js', 'TypeScript', 'GitHub API', 'TailwindCSS', 'Framer Motion'],
    category: 'Web Development',
    featured: true,
    liveUrl: undefined,
    githubUrl: 'https://github.com/akshadjaiswal/dev-wrapped',
    createdAt: '2024-11-01T00:00:00Z',
    images: ['/images/projects/dev-wrapped.png'],
    autoFetched: false,
    githubStars: 0,
    githubForks: 0,
  },
  {
    id: '3',
    slug: 'excuse-generator-pro',
    title: 'Excuse Generator Pro',
    tagline: 'AI-powered excuse generation',
    description: 'Generate creative and plausible excuses for any situation using AI.',
    fullDescription: 'Excuse Generator Pro uses AI to generate contextually appropriate excuses for various situations, from missing meetings to being late.',
    thumbnail: '/images/projects/excuse-generator.png',
    technologies: ['React', 'TypeScript', 'OpenAI API', 'TailwindCSS'],
    category: 'Web Development',
    featured: true,
    liveUrl: undefined,
    githubUrl: 'https://github.com/akshadjaiswal/excuse-generator-pro',
    createdAt: '2024-10-01T00:00:00Z',
    images: ['/images/projects/excuse-generator.png'],
    autoFetched: false,
    githubStars: 0,
    githubForks: 0,
  },
  {
    id: '4',
    slug: 'glide-data-grid',
    title: 'Glide Data Grid',
    tagline: 'High-performance data grid component',
    description: 'A blazingly fast data grid for React applications with virtualization support.',
    fullDescription: 'Glide Data Grid is a high-performance, customizable data grid component built for handling large datasets efficiently.',
    thumbnail: '/images/projects/glide-data-grid.png',
    technologies: ['React', 'TypeScript', 'Canvas API', 'TailwindCSS'],
    category: 'Web Development',
    featured: false,
    liveUrl: undefined,
    githubUrl: 'https://github.com/akshadjaiswal/glide-data-grid',
    createdAt: '2024-09-01T00:00:00Z',
    images: ['/images/projects/glide-data-grid.png'],
    autoFetched: false,
    githubStars: 0,
    githubForks: 0,
  },
  {
    id: '5',
    slug: 'devstart',
    title: 'Devstart',
    tagline: 'CLI tool for bootstrapping projects',
    description: 'A powerful CLI tool to quickly scaffold and initialize development projects.',
    fullDescription: 'Devstart is a command-line interface tool that helps developers quickly set up new projects with best practices and configurations.',
    thumbnail: '/images/projects/devstart-cli.png',
    technologies: ['Node.js', 'TypeScript', 'Commander.js', 'Inquirer'],
    category: 'Web Development',
    featured: false,
    liveUrl: undefined,
    githubUrl: 'https://github.com/akshadjaiswal/devstart',
    createdAt: '2024-08-01T00:00:00Z',
    images: ['/images/projects/devstart-cli.png'],
    autoFetched: false,
    githubStars: 0,
    githubForks: 0,
  },
  {
    id: '6',
    slug: 'explain-like-i-m-5',
    title: 'Explain Like I\'m 5',
    tagline: 'Simplify complex technical concepts',
    description: 'ELI5 approach to explaining technical concepts in simple terms.',
    fullDescription: 'A tool to help break down complex technical topics into easy-to-understand explanations using the "Explain Like I\'m 5" methodology.',
    thumbnail: '/images/projects/explain-like-i-m-5.png',
    technologies: ['React', 'TypeScript', 'TailwindCSS'],
    category: 'Web Development',
    featured: false,
    liveUrl: undefined,
    githubUrl: 'https://github.com/akshadjaiswal/explain-like-i-m-5',
    createdAt: '2024-07-01T00:00:00Z',
    images: ['/images/projects/explain-like-i-m-5.png'],
    autoFetched: false,
    githubStars: 0,
    githubForks: 0,
  },
  {
    id: '7',
    slug: 'side-quest-hq',
    title: 'Side Quest HQ',
    tagline: 'Organize your side projects',
    description: 'A project management tool designed for developers juggling multiple side projects.',
    fullDescription: 'Side Quest HQ helps developers track, prioritize, and manage their side projects with ease.',
    thumbnail: '/images/projects/side-quest-hq.png',
    technologies: ['Next.js', 'TypeScript', 'TailwindCSS'],
    category: 'Web Development',
    featured: true,
    liveUrl: undefined,
    githubUrl: 'https://github.com/akshadjaiswal/side-quest-hq',
    createdAt: '2024-06-01T00:00:00Z',
    images: ['/images/projects/side-quest-hq.png'],
    autoFetched: false,
    githubStars: 0,
    githubForks: 0,
  },
  {
    id: '8',
    slug: 'hot-takes-arena',
    title: 'Hot Takes Arena',
    tagline: 'Share and debate tech opinions',
    description: 'A platform for developers to share and debate their hottest tech takes.',
    fullDescription: 'Hot Takes Arena is a community platform where developers can post controversial opinions about tech and engage in constructive debates.',
    thumbnail: '/images/projects/hot-takes-arena.png',
    technologies: ['React', 'TypeScript', 'TailwindCSS'],
    category: 'Web Development',
    featured: false,
    liveUrl: undefined,
    githubUrl: 'https://github.com/akshadjaiswal/hot-takes-arena',
    createdAt: '2024-05-01T00:00:00Z',
    images: ['/images/projects/hot-takes-arena.png'],
    autoFetched: false,
    githubStars: 0,
    githubForks: 0,
  },
  {
    id: '11',
    slug: 'letter-of-love',
    title: 'Letter of Love',
    tagline: 'A heartfelt digital letter experience',
    description: 'A beautifully crafted digital letter application that lets you compose and share heartfelt messages with a warm, intimate touch.',
    fullDescription: 'Letter of Love is a thoughtfully designed web application for creating and sharing personalized digital letters. Built with care for the user experience, it allows you to craft meaningful messages with a warm, intimate interface.',
    thumbnail: '/images/projects/letter-of-love.png',
    technologies: ['Next.js', 'TypeScript', 'TailwindCSS'],
    category: 'Web Development',
    featured: true,
    liveUrl: 'https://letter-of-love.vercel.app/',
    githubUrl: 'https://github.com/akshadjaiswal/letter-of-love',
    createdAt: '2026-03-15T00:00:00Z',
    images: ['/images/projects/letter-of-love.png'],
    autoFetched: false,
    githubStars: 0,
    githubForks: 0,
    freshBuild: true,
  },
  {
    id: '9',
    slug: 'json-craft',
    title: 'JSON Craft',
    tagline: 'Visual JSON editor and validator',
    description: 'A powerful JSON editor with real-time validation and formatting.',
    fullDescription: 'JSON Craft provides a visual interface for creating, editing, and validating JSON with features like syntax highlighting, formatting, and schema validation.',
    thumbnail: '/images/projects/json-craft.png',
    technologies: ['React', 'TypeScript', 'Monaco Editor', 'TailwindCSS'],
    category: 'Web Development',
    featured: true,
    liveUrl: undefined,
    githubUrl: 'https://github.com/akshadjaiswal/json-craft',
    createdAt: '2024-04-01T00:00:00Z',
    images: ['/images/projects/json-craft.png'],
    autoFetched: false,
    githubStars: 0,
    githubForks: 0,
  },
  {
    id: '12',
    slug: 'freebase',
    title: 'Freebase',
    tagline: 'Open-source alternative to Featurebase',
    description: 'Freebase is an open-source alternative to Featurebase, with feedback boards, changelog, and roadmap with an embeddable widget. Drop in one script tag to add voting-based feedback, a changelog with RSS, and a public roadmap to any product.',
    fullDescription: 'Freebase is a self-hostable, open-source alternative to Featurebase. It bundles a public feedback board (submit, upvote, comment, admin status/category management), a changelog with a Tiptap rich-text editor and RSS feed, and a three-column roadmap kanban, all embeddable into any site via a single lightweight (<20KB gzip) script tag. It also ships a full REST API with API-key auth, HMAC-signed webhooks, multi-org accounts (up to 5 orgs per login), a command palette (⌘K), and an origin allowlist for widget security.',
    thumbnail: '/images/projects/freebase.png',
    technologies: ['Next.js', 'TypeScript', 'Prisma', 'Supabase', 'TailwindCSS', 'PostgreSQL'],
    category: 'Web Development',
    featured: true,
    liveUrl: 'https://freebase.vercel.app',
    githubUrl: 'https://github.com/akshadjaiswal/freebase',
    createdAt: '2026-06-06T00:00:00Z',
    images: ['/images/projects/freebase.png'],
    autoFetched: false,
    githubStars: 0,
    githubForks: 0,
    freshBuild: true,
  },
];

// This file is now primarily used for configuration
// Actual projects are fetched from GitHub via the API route
export const PROJECTS: Project[] = FALLBACK_PROJECTS;

/**
 * Get related projects based on shared technologies, category, and complexity
 */
export function getRelatedProjects(
  currentProject: Project,
  allProjects: Project[],
  limit = 3
): Project[] {
  // Exclude current project
  const candidates = allProjects.filter((p) => p.id !== currentProject.id);

  // Calculate relevance score for each project
  const scoredProjects = candidates.map((project) => {
    let score = 0;

    // Shared technologies (most important)
    const sharedTechs = project.technologies.filter((tech) =>
      currentProject.technologies.includes(tech)
    );
    score += sharedTechs.length * 3;

    // Same category
    if (project.category === currentProject.category) {
      score += 2;
    }

    // Same complexity level
    if (project.complexity && currentProject.complexity && project.complexity === currentProject.complexity) {
      score += 1;
    }

    // Prefer featured projects slightly
    if (project.featured) {
      score += 0.5;
    }

    return { project, score };
  });

  // Sort by score and return top results
  return scoredProjects
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.project);
}
