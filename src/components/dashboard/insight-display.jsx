import { useState, useTransition } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Volume2, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getSpeech } from '@/app/actions';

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
        <CardContent className="space-y-4">
          <h3 className="font-semibold text-lg">Reasoning</h3>
          <p className="text-muted-foreground">{data.reasoning}</p>
        </CardContent>
      </Card>
    </div>
  );
}