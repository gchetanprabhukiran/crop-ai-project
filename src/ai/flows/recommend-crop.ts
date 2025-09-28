'use server';

/**
 * @fileOverview A Genkit flow for recommending a crop based on soil and weather data.
 *
 * - recommendCrop - A function that recommends a crop.
 */

import {ai} from '@/ai/genkit';
import { RecommendCropInputSchema, RecommendCropOutputSchema, type RecommendCropInput } from '@/lib/types';

export async function recommendCrop(input: RecommendCropInput) {
  return recommendCropFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendCropPrompt',
  input: {schema: RecommendCropInputSchema},
  output: {schema: RecommendCropOutputSchema},
  prompt: `You are an expert agriculturalist in India. Your task is to recommend the single best crop to grow based on the provided soil and weather conditions, and also suggest suitable fertilizers.

Analyze the following data for a farm located in {{{location}}}:
- Nitrogen (N): {{{N}}}
- Phosphorus (P): {{{P}}}
- Potassium (K): {{{K}}}
- Temperature: {{{temperature}}}°C
- Humidity: {{{humidity}}}%
- Soil pH: {{{ph}}}
- Rainfall: {{{rainfall}}} mm

Based on this data:
1. Determine the most suitable crop.
2. Provide a detailed reasoning for your recommendation, explaining how the given conditions are favorable for the recommended crop.
3. Recommend 2-3 fertilizers that would be beneficial for this crop given the soil's nutrient levels. For each fertilizer, provide its name, a brief reason why it's needed, and a placeholder product URL. Use "https://example.com/fertilizer" for all product URLs.`,
});

const recommendCropFlow = ai.defineFlow(
  {
    name: 'recommendCropFlow',
    inputSchema: RecommendCropInputSchema,
    outputSchema: RecommendCropOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
