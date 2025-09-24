import type { AiData } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Droplets, Bug, TestTube } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

type InsightDisplayProps = {
  data: AiData;
  predictedYield: number;
};

const recommendationIcons = {
  irrigation: <Droplets className="h-8 w-8 text-chart-1" />,
  fertilization: <TestTube className="h-8 w-8 text-chart-2" />,
  pestControl: <Bug className="h-8 w-8 text-chart-3" />,
};

export function InsightDisplay({ data, predictedYield }: InsightDisplayProps) {
  const { recommendations, explanation } = data;

  return (
    <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
      {/* Left Column: Yield and Explanation */}
      <div className="space-y-8 lg:col-span-2">
        <Card className="overflow-hidden">
            <CardHeader className="flex flex-row items-start bg-muted/50">
                <div className="grid gap-0.5">
                    <CardTitle className="font-headline group flex items-center gap-2 text-2xl">
                    Yield Prediction & Explanation
                    </CardTitle>
                    <CardDescription>AI-powered analysis of your input data.</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="p-6 text-sm">
                <div className="grid gap-3">
                    <div className="font-semibold">Predicted Yield</div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-bold tracking-tighter text-primary">{predictedYield}</span>
                        <span className="text-sm text-muted-foreground">tons/hectare</span>
                    </div>
                </div>
                <Separator className="my-4" />
                <div className="grid gap-3">
                    <div className="font-semibold">Key Factors Analysis</div>
                    <p className="text-muted-foreground">{explanation.explanation}</p>
                </div>
            </CardContent>
        </Card>
      </div>

      {/* Right Column: Recommendations */}
      <div className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-xl">Recommendations</CardTitle>
                <CardDescription>Actionable steps to optimize your yield.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 <RecommendationItem 
                    icon={recommendationIcons.irrigation} 
                    title="Irrigation" 
                    description={recommendations.irrigationRecommendation} />
                 <RecommendationItem 
                    icon={recommendationIcons.fertilization} 
                    title="Fertilization" 
                    description={recommendations.fertilizationRecommendation} />
                <RecommendationItem 
                    icon={recommendationIcons.pestControl} 
                    title="Pest Control" 
                    description={recommendations.pestControlRecommendation} />
            </CardContent>
        </Card>
      </div>
    </div>
  );
}

function RecommendationItem({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
    return (
        <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                {icon}
            </div>
            <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="text-sm text-muted-foreground">{description}</p>
            </div>
        </div>
    );
}
