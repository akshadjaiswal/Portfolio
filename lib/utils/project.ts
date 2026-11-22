import type { Project } from '@/lib/types';

// "Fresh Build" badge = project created in the last ~6 months
const FRESH_BUILD_DAYS = 180;

export function isFreshBuild(createdAt?: string): boolean {
  if (!createdAt) return false;
  const age = Date.now() - new Date(createdAt).getTime();
  return age >= 0 && age < FRESH_BUILD_DAYS * 24 * 60 * 60 * 1000;
}

export function withFreshBuild<T extends Pick<Project, 'createdAt'>>(project: T): T & { freshBuild: boolean } {
  return { ...project, freshBuild: isFreshBuild(project.createdAt) };
}
