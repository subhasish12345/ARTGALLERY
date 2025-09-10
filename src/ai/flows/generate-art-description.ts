'use server';

/**
 * @fileOverview An AI agent for generating artwork descriptions.
 *
 * - generateArtDescription - A function that generates a description for an artwork based on its title.
 * - GenerateArtDescriptionInput - The input type for the generateArtDescription function.
 * - GenerateArtDescriptionOutput - The return type for the generateArtDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateArtDescriptionInputSchema = z.object({
  title: z.string().describe('The title of the artwork.'),
});
export type GenerateArtDescriptionInput = z.infer<typeof GenerateArtDescriptionInputSchema>;

const GenerateArtDescriptionOutputSchema = z.object({
  description: z
    .string()
    .describe('A creative and compelling description of the artwork, suitable for a gallery listing.'),
});
export type GenerateArtDescriptionOutput = z.infer<typeof GenerateArtDescriptionOutputSchema>;

export async function generateArtDescription(input: GenerateArtDescriptionInput): Promise<GenerateArtDescriptionOutput> {
  return generateArtDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateArtDescriptionPrompt',
  input: {schema: GenerateArtDescriptionInputSchema},
  output: {schema: GenerateArtDescriptionOutputSchema},
  prompt: `You are an expert art curator. Your task is to write a brief, elegant, and compelling gallery description for an artwork based solely on its title.

The description should be a single paragraph, around 2-3 sentences long. It should evoke emotion and imagination, hinting at the potential story or feeling behind the piece without being too literal.

Artwork Title: {{{title}}}

Generate the description.`,
});

const generateArtDescriptionFlow = ai.defineFlow(
  {
    name: 'generateArtDescriptionFlow',
    inputSchema: GenerateArtDescriptionInputSchema,
    outputSchema: GenerateArtDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
