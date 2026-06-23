'use server';
/**
 * @fileOverview A Genkit flow for generating SEO metadata (title, meta description, keywords) based on content.
 *
 * - generateSeoMetadata - A function that leverages AI to suggest SEO-friendly metadata.
 * - AiSeoMetadataGeneratorInput - The input type for the generateSeoMetadata function.
 * - AiSeoMetadataGeneratorOutput - The return type for the generateSeoMetadata function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiSeoMetadataGeneratorInputSchema = z.object({
  contentType: z
    .string()
    .describe('The type of content (e.g., "news post", "impact story", "campaign").'),
  content: z
    .string()
    .describe('The main text content for which to generate SEO metadata.'),
  existingTitle: z
    .string()
    .optional()
    .describe(
      'An optional existing title for the content. The AI can refine or suggest a new one.'
    ),
});
export type AiSeoMetadataGeneratorInput = z.infer<
  typeof AiSeoMetadataGeneratorInputSchema
>;

const AiSeoMetadataGeneratorOutputSchema = z.object({
  seoTitle: z
    .string()
    .max(60)
    .describe(
      'An SEO-friendly title for the content, optimized for search engines (max 60 characters).'
    ),
  metaDescription: z
    .string()
    .max(160)
    .describe(
      'A concise and compelling meta description for the content, optimized for search engines (max 160 characters).'
    ),
  keywords: z
    .array(z.string())
    .min(3)
    .max(10)
    .describe('A JSON array of 3 to 10 relevant keywords for the content.'),
});
export type AiSeoMetadataGeneratorOutput = z.infer<
  typeof AiSeoMetadataGeneratorOutputSchema
>;

export async function generateSeoMetadata(
  input: AiSeoMetadataGeneratorInput
): Promise<AiSeoMetadataGeneratorOutput> {
  return aiSeoMetadataGeneratorFlow(input);
}

const generateSeoMetadataPrompt = ai.definePrompt({
  name: 'generateSeoMetadataPrompt',
  input: { schema: AiSeoMetadataGeneratorInputSchema },
  output: { schema: AiSeoMetadataGeneratorOutputSchema },
  prompt: `You are an expert SEO specialist for a nonprofit organization, MagMens Foundation. Your task is to generate SEO-friendly metadata for a piece of content.

Content Type: {{{contentType}}}
{{#if existingTitle}}Existing Title: {{{existingTitle}}}{{/if}}
Content:
{{{content}}}

Based on the provided content, please generate the following:
1.  An SEO-friendly title (seoTitle) that is concise, engaging, and keyword-rich, ideally under 60 characters.
2.  A compelling meta description (metaDescription) that summarizes the content, includes relevant keywords, and encourages clicks, ideally under 160 characters.
3.  A JSON array of 3 to 10 highly relevant keywords (keywords) that accurately reflect the content and improve search engine discoverability.

Ensure the output is in valid JSON format as per the output schema.
`,
});

const aiSeoMetadataGeneratorFlow = ai.defineFlow(
  {
    name: 'aiSeoMetadataGeneratorFlow',
    inputSchema: AiSeoMetadataGeneratorInputSchema,
    outputSchema: AiSeoMetadataGeneratorOutputSchema,
  },
  async (input) => {
    const { output } = await generateSeoMetadataPrompt(input);
    if (!output) {
      throw new Error('Failed to generate SEO metadata.');
    }
    return output;
  }
);
