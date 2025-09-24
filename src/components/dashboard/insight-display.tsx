import type { AiData } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

type InsightDisplayProps = {
  data: AiData;
};

export function InsightDisplay({ data }: InsightDisplayProps) {
  const { recommendations } = data;

  return (
    <div className="mt-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-xl">Crop Recommendations</CardTitle>
          <CardDescription>AI-powered suggestions based on your data.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>{recommendations.irrigationRecommendation}</p>
          <p>{recommendations.fertilizationRecommendation}</p>
          <p>{recommendations.pestControlRecommendation}</p>
        </CardContent>
      </Card>
    </div>
  );
}
