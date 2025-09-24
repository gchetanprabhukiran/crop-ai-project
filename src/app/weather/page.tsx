'use client';

import { useState, useEffect } from 'react';
import { DashboardHeader } from '@/components/dashboard/dashboard-header';
import { SidebarNav } from '@/components/dashboard/sidebar-nav';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Thermometer, Droplets } from 'lucide-react';

export default function WeatherPage() {
  const [temperature, setTemperature] = useState(25);
  const [humidity, setHumidity] = useState(40);

  useEffect(() => {
    const updateWeatherData = () => {
      setTemperature(25 + Math.floor(Math.random() * 10)); // 25 to 34
      setHumidity(40 + Math.floor(Math.random() * 20)); // 40 to 59
    };

    const interval = setInterval(updateWeatherData, 5000);

    // Clean up the interval on component unmount
    return () => clearInterval(interval);
  }, []); // Empty dependency array means this effect runs once on mount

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
              <CardTitle className="font-headline text-2xl">Live Weather Simulation</CardTitle>
              <CardDescription>
                Simulated real-time weather conditions for your location. Data updates every 5 seconds.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Temperature</CardTitle>
                    <Thermometer className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div id="temp" className="text-2xl font-bold">
                      {temperature}°C
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Current ambient temperature
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Humidity</CardTitle>
                    <Droplets className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div id="humidity" className="text-2xl font-bold">
                      {humidity}%
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Current relative humidity
                    </p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
