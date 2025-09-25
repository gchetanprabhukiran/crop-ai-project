'use client';

import { useState, useTransition, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { getAiInsights } from '../actions';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';

import type { FormData, AiData } from '@/lib/types';

import { SidebarNav } from '@/components/dashboard/sidebar-nav';
import { DashboardHeader } from '@/components/dashboard/dashboard-header';
import { YieldForm } from '@/components/dashboard/yield-form';
import { InsightDisplay } from '@/components/dashboard/insight-display';
import { InitialState } from '@/components/dashboard/initial-state';
import { Skeleton } from '@/components/ui/skeleton';
import { Loader2 } from 'lucide-react';

export default function CropRecommendationPage() {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const [aiData, setAiData] = useState<AiData | null>(null);
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    // If auth state is not loading and there's no user, redirect to login.
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);
  
  const handleFormSubmit = (data: FormData) => {
    setAiData(null); // Clear previous results
    
    startTransition(async () => {
      const result = await getAiInsights(data);
      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
      } else if (result.data) {
        setAiData(result.data);
      }
    });
  };

  const scrollToForm = () => {
    document.getElementById('yield-form')?.scrollIntoView({ behavior: 'smooth' });
  }

  // Show a loading spinner while checking for user auth state
  if (isUserLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  // If there's a user, render the dashboard content.
  if (user) {
    return (
      <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
        <aside className="hidden border-r bg-sidebar text-sidebar-foreground md:block">
          <div className="flex h-full max-h-screen flex-col gap-2">
              <SidebarNav />
          </div>
        </aside>
        <div className="flex flex-col">
          <DashboardHeader />
          <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
            <div id="yield-form">
              <YieldForm onSubmit={handleFormSubmit} isPending={isPending} />
            </div>
            
            {isPending && <LoadingState />}
            
            {aiData && (
              <InsightDisplay data={aiData} />
            )}

            {!isPending && !aiData && (
              <InitialState onGetStartedClick={scrollToForm} />
            )}
          </main>
        </div>
      </div>
    );
  }

  // Return null or a minimal loader if redirecting. The user will not see this for long.
  return null;
}

function LoadingState() {
    return (
        <div className="mt-8 space-y-8">
            <Skeleton className="h-[250px] w-full rounded-lg" />
        </div>
    );
}