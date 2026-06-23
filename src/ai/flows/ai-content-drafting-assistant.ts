'use server';
/**
 * @fileOverview An AI content drafting assistant that generates social media captions and blog excerpts
 * from raw mission reports or campaign updates for MagMens Foundation.
 *
 * - generateContentDrafts - A function that handles the content drafting process.
 * - GenerateContentDraftsInput - The input type for the generateContentDrafts function.
 * - GenerateContentDraftsOutput - The return type for the generateContentDrafts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateContentDraftsInputSchema = z.object({
  reportText: z.string().describe('The raw mission report or campaign update text.'),
});
export type GenerateContentDraftsInput = z.infer<typeof GenerateContentDraftsInputSchema>;

const GenerateContentDraftsOutputSchema = z.object({
  socialMediaCaption: z.string().describe('A concise, engaging social media caption (e.g., for platforms like X, Facebook, Instagram) up to 280 characters, including relevant hashtags and emojis.').max(280),
  blogExcerpt: z.string().describe('A compelling blog excerpt (100-150 words) suitable for a blog post or website news section, highlighting impact and encouraging further reading.'),
});
export type GenerateContentDraftsOutput = z.infer<typeof GenerateContentDraftsOutputSchema>;

export async function generateContentDrafts(input: GenerateContentDraftsInput): Promise<GenerateContentDraftsOutput> {
  return generateContentDraftsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contentDraftingAssistantPrompt',
  input: {schema: GenerateContentDraftsInputSchema},
  output: {schema: GenerateContentDraftsOutputSchema},
  prompt: `You are an AI content drafting assistant for MagMens Foundation, a nonprofit organization. Your goal is to transform raw reports into engaging social media captions and blog excerpts that communicate compassion, dignity, transparency, measurable impact, and hope. Ensure the content aligns with the Foundation's brand and tone.\n\nMagMens Foundation Brand Identity:\nTagline: “Nourishing Bodies. Educating Minds. Restoring Hope.”\nSupporting Line: “Filling plates. Opening classroom doors. Building brighter futures.”\nMission Statement: “Our mission is to alleviate poverty and restore hope for underprivileged individuals and families by providing essential food security and access to quality education. We are dedicated to filling plates and opening classroom doors, empowering the vulnerable to break the cycle of dependency and build a brighter future.”\nCore Values: Compassion, Dignity, Equity, Accountability, Empowerment, Community.\n\nBased on the following raw report or update, generate:\n1. A concise, engaging social media caption (up to 280 characters, including relevant hashtags and emojis) that highlights key impact or action, evokes hope, and encourages engagement.\n2. A compelling blog excerpt (100-150 words) suitable for a blog post or website news section. This excerpt should summarize the report, highlight the impact, and encourage further reading or support.\n\nRaw Report/Update:\n{{{reportText}}}`,
});

const generateContentDraftsFlow = ai.defineFlow(
  {
    name: 'generateContentDraftsFlow',
    inputSchema: GenerateContentDraftsInputSchema,
    outputSchema: GenerateContentDraftsOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate content drafts.');
    }
    return output;
  }
);
