'use client';
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './sanity/schemaTypes';

const rawId = (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '').trim().replace(/^["']|["']$/g, '').toLowerCase();
const safeId = /^[a-z0-9-]+$/.test(rawId) ? rawId : 'not-configured';

export default defineConfig({
  basePath: '/studio',
  name: 'akash_miskar_studio',
  title: 'Akash Miskar Photography',
  projectId: safeId,
  dataset: (process.env.NEXT_PUBLIC_SANITY_DATASET || 'production').trim().replace(/^["']|["']$/g, ''),
  plugins: [structureTool()],
  schema: {
    types: schemaTypes,
  },
});
