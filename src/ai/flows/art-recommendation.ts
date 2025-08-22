// This is a server-side file!
'use server';

/**
 * @fileOverview A personalized art recommendation AI agent.
 *
 * - artRecommendation - A function that handles the art recommendation process.
 * - ArtRecommendationInput - The input type for the artRecommendation function.
 * - ArtRecommendationOutput - The return type for the artRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ArtRecommendationInputSchema = z.object({
  viewingHistory: z
    .string()
    .describe(
      'The user viewing history which is a comma separated list of art pieces that the user has interacted with.'
    ),
  preferences: z.string().describe('The user preferences of art.'),
});
export type ArtRecommendationInput = z.infer<typeof ArtRecommendationInputSchema>;

const ArtRecommendationOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('The personalized art recommendations for the user based on their viewing history and preferences.'),
});
export type ArtRecommendationOutput = z.infer<typeof ArtRecommendationOutputSchema>;

export async function artRecommendation(input: ArtRecommendationInput): Promise<ArtRecommendationOutput> {
  return artRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'artRecommendationPrompt',
  input: {schema: ArtRecommendationInputSchema},
  output: {schema: ArtRecommendationOutputSchema},
  prompt: `You are an expert art recommender. Given the user's viewing history and preferences, you will recommend new artworks that the user might be interested in.

User Viewing History: {{{viewingHistory}}}
User Preferences: {{{preferences}}}

Based on this information, what art pieces will the user like?`,
});

const artRecommendationFlow = ai.defineFlow(
  {
    name: 'artRecommendationFlow',
    inputSchema: ArtRecommendationInputSchema,
    outputSchema: ArtRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
