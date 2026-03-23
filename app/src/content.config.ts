import { defineCollection, z } from 'astro:content';

const casesCollection = defineCollection({
  // Type is currently data, tracking active cases for funding
  type: 'data', 
  schema: z.object({
    domain: z.string(),
    title: z.string(),
    description: z.string(),
    fundingGoal: z.number(),
    c402Endpoint: z.string().url().optional(),
    status: z.enum(['active', 'funded', 'urgent'])
  })
});

// Using Astro 5 content.config.ts conventions
export const collections = {
  'cases': casesCollection,
};
