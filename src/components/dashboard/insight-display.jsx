import { useState, useTransition } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Volume2, Loader2, ShoppingCart, Leaf } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getSpeech } from '@/app/actions';
import Link from 'next/link';

export function InsightDisplay({ data }) {
  const [audio, setAudio] = useState(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleReadAloud = () => {
    if (audio) {
      const audioPlayer = new Audio(audio);
      audioPlayer.play();
      return;
    }

    const textToSpeak = `Recommendation: ${data.recommendedCrop}. Reasoning: ${data.reasoning}`;
    
    startTransition(async () => {
      const result = await getSpeech(textToSpeak);
      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
      } else if (result.data) {
        const audioDataUri = result.data.media;
        setAudio(audioDataUri);
        const audioPlayer = new Audio(audioDataUri);
        audioPlayer.play();
      }
    });
  };

  return (
    <div className="mt-8">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="font-headline text-2xl">
                Recommended Crop: <span className="text-primary">{data.recommendedCrop}</span>
              </CardTitle>
              <CardDescription>AI-powered recommendation based on your data.</CardDescription>
            </div>
            <Button variant="outline" size="icon" onClick={handleReadAloud} disabled={isPending}>
              {isPending ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Volume2 className="h-5 w-5" />
              )}
              <span className="sr-only">Read aloud</span>
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="font-semibold text-lg">Reasoning</h3>
            <p className="text-muted-foreground">{data.reasoning}</p>
          </div>
          
          {data.fertilizerRecommendations?.length > 0 && (
            <div>
              <h3 className="font-semibold text-lg mb-4">Recommended Fertilizers</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.fertilizerRecommendations.map((fert, index) => (
                  <Card key={index} className="flex flex-col">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-base">
                        <Leaf className="w-5 h-5 text-primary"/>
                        {fert.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-sm text-muted-foreground">{fert.reason}</p>
                    </CardContent>
                    <div className="p-6 pt-0">
                      <Button asChild className="w-full">
                        <Link href={fert.productUrl} target="_blank" rel="noopener noreferrer">
                          <ShoppingCart className="mr-2 h-4 w-4" />
                          Buy Now
                        </Link>
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
