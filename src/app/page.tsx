'use client';

import { useState, useTransition } from 'react';
import { useToast } from '@/hooks/use-toast';
import { getAiInsights } from './actions';

import type { FormData, AiData } from '@/lib/types';

import { SidebarNav } from '@/components/dashboard/sidebar-nav';
import { DashboardHeader } from '@/components/dashboard/dashboard-header';
import { YieldForm } from '@/components/dashboard/yield-form';
import { InsightDisplay } from '@/components/dashboard/insight-display';
import { InitialState } from '@/components/dashboard/initial-state';
import { Skeleton } from '@/components/ui/skeleton';

export default function Dashboard() {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const [aiData, setAiData] = useState<AiData | null>(null);
  const [currentYield, setCurrentYield] = useState<number>(0);
  
  const handleFormSubmit = (data: FormData) => {
    setAiData(null); // Clear previous results
    setCurrentYield(data.predictedYield);
    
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
          
          {!isPending && aiData && (
            <InsightDisplay data={aiData} predictedYield={currentYield} />
          )}

          {!isPending && !aiData && (
            <InitialState onGetStartedClick={scrollToForm} />
          )}
        </main>
      </div>
    </div>
  );
}

function LoadingState() {
    return (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-8">
                <Skeleton className="h-[250px] w-full rounded-lg" />
            </div>
            <div className="space-y-6">
                <Skeleton className="h-[350px] w-full rounded-lg" />
            </div>
        </div>
    );
}
