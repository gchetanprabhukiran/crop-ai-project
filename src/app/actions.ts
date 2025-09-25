'use server';

import { recommendCrop } from '@/ai/flows/recommend-crop';
import { diagnosePlant } from '@/ai/flows/diagnose-plant';

export async function getAiInsights(
  data
) {
  try {
    const result = await recommendCrop(data);

    if (!result) {
      throw new Error('Failed to generate AI insights.');
    }

    return {
      data: result,
      error: null,
    };
  } catch (err) {
    console.error(err);
    const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
    return { data: null, error: `Error generating insights: ${errorMessage}` };
  }
}

export async function getPestDiagnosis(
  input
) {
  try {
    const result = await diagnosePlant(input);
    if (!result) {
      throw new Error('Failed to generate diagnosis.');
    }
    return { data: result, error: null };
  } catch (err) {
    console.error(err);
    const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
    return { data: null, error: `Error generating diagnosis: ${errorMessage}` };
  }
}
