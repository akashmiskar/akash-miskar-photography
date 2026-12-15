import { createClient } from 'next-sanity';

export const projectId = (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '').trim().replace(/^["']|["']$/g, '').toLowerCase();
export const dataset = (process.env.NEXT_PUBLIC_SANITY_DATASET || 'production').trim().replace(/^["']|["']$/g, '');
export const apiVersion = '2025-01-01';

export const isValidProjectId = (id = projectId) => /^[a-z0-9-]+$/.test(id);
export const isSanityConfigured = () => Boolean(projectId && isValidProjectId(projectId));

export function getSanityClient() {
  return createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: true,
  });
}
