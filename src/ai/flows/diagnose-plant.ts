'use server';
/**
 * @fileOverview A plant problem diagnosis AI agent.
 *
 * - diagnosePlant - A function that handles the plant diagnosis process.
 * - DiagnosePlantInput - The input type for the diagnosePlant function.
 * - DiagnosePlantOutput - The return type for the diagnosePlant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const DiagnosePlantInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a plant, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  description: z.string().describe('The user\'s description of the plant problem.'),
});
export type DiagnosePlantInput = z.infer<typeof DiagnosePlantInputSchema>;

export const DiagnosePlantOutputSchema = z.object({
  isPlant: z.boolean().describe('Whether or not the image appears to contain a plant.'),
  isHealthy: z.boolean().describe('Whether or not the plant appears to be healthy.'),
  diagnosis: z
    .string()
    .describe(
      'The name of the disease or pest affecting the plant. "None" if healthy.'
    ),
  reasoning: z
    .string()
    .describe('A detailed explanation of why the AI reached this diagnosis, citing visual evidence from the photo and information from the user\'s description.'),
  treatment: z
    .array(z.string())
    .describe(
      'A list of actionable treatment steps to address the diagnosed issue. Provide at least 3 steps. "None" if healthy.'
    ),
});
export type DiagnosePlantOutput = z.infer<typeof DiagnosePlantOutputSchema>;


export async function diagnosePlant(input: DiagnosePlantInput): Promise<DiagnosePlantOutput> {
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
