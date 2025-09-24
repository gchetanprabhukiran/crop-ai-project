'use server';

import { recommendCrop } from '@/ai/flows/recommend-crop';
import type { FormData, AiData } from '@/lib/types';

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
