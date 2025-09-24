'use server';

import { recommendCrop } from '@/ai/flows/recommend-crop';
import { diagnosePlant } from '@/ai/flows/diagnose-plant';
import type { FormData, AiData, DiagnosePlantInput, DiagnosePlantOutput } from '@/lib/types';

export async function getAiInsights(
  data: FormData
): Promise<{ data: AiData | null; error: string | null }> {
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
  input: DiagnosePlantInput
): Promise<{ data: DiagnosePlantOutput | null; error: string | null }> {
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
