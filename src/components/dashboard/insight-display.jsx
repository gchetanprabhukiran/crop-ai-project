import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function InsightDisplay({ data }) {
  return (
    <div className="mt-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">
            Recommended Crop: <span className="text-primary">{data.recommendedCrop}</span>
          </CardTitle>
          <CardDescription>AI-powered recommendation based on your data.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <h3 className="font-semibold text-lg">Reasoning</h3>
          <p className="text-muted-foreground">{data.reasoning}</p>
        </CardContent>
      </Card>
    </div>
  );
}
