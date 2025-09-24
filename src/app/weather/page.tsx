'use client';

import { DashboardHeader } from '@/components/dashboard/dashboard-header';
import { SidebarNav } from '@/components/dashboard/sidebar-nav';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CloudDrizzle } from 'lucide-react';

export default function WeatherPage() {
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
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Weather Information</CardTitle>
              <CardDescription>
                Current weather conditions and forecast for your location.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center justify-center gap-4 rounded-lg border border-dashed p-8 text-center">
                <CloudDrizzle className="h-16 w-16 text-muted-foreground" />
                <h3 className="font-headline text-xl font-bold tracking-tight">
                  Weather API Not Connected
                </h3>
                <p className="max-w-md text-sm text-muted-foreground">
                  To see weather data, please connect to a weather API service.
                </p>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
