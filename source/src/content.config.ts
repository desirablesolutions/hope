import { z, defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const campaignsCollection = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/campaigns" }),
  schema: z.object({
    title: z.string().max(100),
    author: z.string(),
    publishedDate: z.date(),
    walletAddress: z.string().regex(/^0x[a-fA-F0-9]{40}$/, "Invalid EVM Address"),
    signature: z.string(), // Cryptographic proof of authorship
    goalUsd: z.number().positive(),
    priority: z.enum(['Low', 'Medium', 'High', 'Critical']),
    topics: z.array(z.string()).max(5),
    verifiedBy: z.array(z.string()).optional(), // Array of Org slugs
    isPinned: z.boolean().default(false),
    ledger: z.array(z.object({
      item: z.string(),
      costUsd: z.number(),
      priorityLevel: z.number().min(1).max(5)
    }))
  }),
});

export const collections = {
  'campaigns': campaignsCollection,
};
