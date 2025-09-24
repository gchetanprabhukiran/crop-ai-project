'use server';
/**
 * @fileOverview A plant problem diagnosis AI agent.
 *
 * - diagnosePlant - A function that handles the plant diagnosis process.
 */

import {ai} from '@/ai/genkit';
import { DiagnosePlantInputSchema, DiagnosePlantOutputSchema, type DiagnosePlantInput } from '@/lib/types';


export async function diagnosePlant(input: DiagnosePlantInput) {
  return diagnosePlantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'diagnosePlantPrompt',
  input: {schema: DiagnosePlantInputSchema},
  output: {schema: DiagnosePlantOutputSchema},
  prompt: `You are an expert botanist and plant pathologist. Your task is to diagnose issues with a plant based on a photograph and a user's description.

Analyze the provided image and description to identify the plant, determine if it's healthy, and diagnose any diseases or pests.

- If the image does not appear to contain a plant, set isPlant to false and fill the other fields with "N/A" or false.
- If the plant is healthy, set isHealthy to true, and provide "None" for diagnosis and treatment.
- If the plant is unhealthy, identify the specific disease or pest. Provide a detailed reasoning for your diagnosis, referencing both the user's description and visual cues from the photo.
- Provide a clear, step-by-step list of treatment recommendations.

User's Description: {{{description}}}
Plant Photo: {{media url=photoDataUri}}`,
});

const diagnosePlantFlow = ai.defineFlow(
  {
    name: 'diagnosePlantFlow',
    inputSchema: DiagnosePlantInputSchema,
    outputSchema: DiagnosePlantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
