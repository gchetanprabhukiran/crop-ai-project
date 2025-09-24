import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function InitialState({ onGetStartedClick }: { onGetStartedClick: () => void }) {
  const heroImage = PlaceHolderImages.find(p => p.id === 'farm-hero');

  return (
    <div className="mt-8 flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm">
      <div className="flex flex-col items-center gap-4 p-8 text-center">
        {heroImage ? (
             <Image
                src={heroImage.imageUrl}
                width={400}
                height={300}
                alt={heroImage.description}
                className="rounded-lg object-cover"
                data-ai-hint={heroImage.imageHint}
            />
        ) : (
             <div className="flex h-[300px] w-[400px] items-center justify-center rounded-lg bg-muted">
                <p className="text-muted-foreground">Placeholder Image</p>
             </div>
        )}
       
        <h3 className="font-headline text-2xl font-bold tracking-tight">
          Welcome to Your AI Farming Assistant
        </h3>
        <p className="max-w-md text-sm text-muted-foreground">
          Fill out the form to get started. Our AI will analyze your data and provide personalized predictions and recommendations to help you optimize your crop yield.
        </p>
        <Button className="mt-4" onClick={onGetStartedClick}>
          Get Started
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
