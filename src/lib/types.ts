
import {z} from 'genkit';

// === Crop Recommendation Schemas ===
export const RecommendCropInputSchema = z.object({
  N: z.number().describe('Nitrogen content in the soil.'),
  P: z.number().describe('Phosphorus content in the soil.'),
  K: z.number().describe('Potassium content in the soil.'),
  temperature: z.number().describe('Temperature in Celsius.'),
  humidity: z.number().describe('Relative humidity percentage.'),
  ph: z.number().describe('The pH value of the soil.'),
  rainfall: z.number().describe('Rainfall in mm.'),
  location: z.string().describe('The geographical location (e.g., state in India).'),
});
export type RecommendCropInput = z.infer<typeof RecommendCropInputSchema>;

export const RecommendCropOutputSchema = z.object({
  recommendedCrop: z.string().describe('The single best crop to grow based on the inputs.'),
  reasoning: z
    .string()
    .describe('A detailed explanation for why this crop is recommended, considering all the input factors.'),
  fertilizerRecommendations: z.array(z.object({
    name: z.string().describe('The name of the recommended fertilizer (e.g., Urea, DAP, Muriate of Potash).'),
    reason: z.string().describe('A brief explanation of why this fertilizer is recommended for the given crop and soil conditions.'),
    productUrl: z.string().url().describe('A placeholder URL to a product page for purchasing the fertilizer. Use "https://example.com/fertilizer" as a placeholder.'),
  })).describe('A list of 2-3 recommended fertilizers for the suggested crop.'),
});
export type AiData = z.infer<typeof RecommendCropOutputSchema>;
export type FormData = RecommendCropInput;


// === Pest Diagnosis Schemas ===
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
