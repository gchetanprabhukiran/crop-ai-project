'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';

import { SidebarNav } from '@/components/dashboard/sidebar-nav';
import { DashboardHeader } from '@/components/dashboard/dashboard-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Leaf, Bug, Thermometer, Droplets, Umbrella, Beaker, Newspaper, ArrowRight } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const stringToSeed = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0; 
  }
  return Math.abs(hash);
};

export default function Dashboard() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  // Weather State
  const [temperature, setTemperature] = useState(28);
  const [humidity, setHumidity] = useState(55);
  const [rainfall, setRainfall] = useState(12);

  // Soil State
  const [soilData, setSoilData] = useState({ N: 85, P: 45, K: 180, ph: 7.1 });
  
  const newsImage1 = PlaceHolderImages.find(p => p.id === 'trending-news');
  const newsImage2 = PlaceHolderImages.find(p => p.id === 'farm-hero');
  const newsImage3 = PlaceHolderImages.find(p => p.id === 'market-prices');

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  useEffect(() => {
    const updateWeatherData = () => {
      const seed = stringToSeed("Maharashtra"); // Use a fixed seed for dashboard consistency
      const randomFactor = (seed % 100) / 100;

      let baseTemp = 22 + (randomFactor * 15);
      let baseHumidity = 35 + (randomFactor * 30);
      let baseRainfall = 8 + (randomFactor * 40);

      setTemperature(Math.floor(baseTemp + Math.random() * 5));
      setHumidity(Math.floor(baseHumidity + Math.random() * 15));
      setRainfall(Math.floor(baseRainfall + Math.random() * 20));
    };

    const interval = setInterval(updateWeatherData, 10000);
    return () => clearInterval(interval);
  }, []);

  if (isUserLoading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <aside className="hidden border-r bg-sidebar text-sidebar-foreground md:block">
        <SidebarNav />
      </aside>
      <div className="flex flex-col">
        <DashboardHeader />
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
          <div className="flex items-center">
            <h1 className="text-lg font-semibold md:text-2xl">Dashboard</h1>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Quick Actions */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4">
                <Link href="/crop-recommendation">
                  <Button className="w-full justify-start gap-2">
                    <Leaf /> Crop Recommendation
                  </Button>
                </Link>
                <Link href="/pest-diagnosis">
                  <Button className="w-full justify-start gap-2">
                    <Bug /> Pest & Disease Diagnosis
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Weather Card */}
            <Card className="lg:col-span-2">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle>Live Weather</CardTitle>
                <Link href="/weather">
                    <Button variant="ghost" size="sm">View More <ArrowRight className="ml-2 h-4 w-4" /></Button>
                </Link>
              </CardHeader>
              <CardContent className="grid grid-cols-3 gap-4">
                <div className="flex items-center gap-2">
                  <Thermometer className="h-6 w-6 text-primary" />
                  <div>
                    <div className="font-bold text-2xl">{temperature}°C</div>
                    <div className="text-xs text-muted-foreground">Temperature</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Droplets className="h-6 w-6 text-primary" />
                  <div>
                    <div className="font-bold text-2xl">{humidity}%</div>
                    <div className="text-xs text-muted-foreground">Humidity</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Umbrella className="h-6 w-6 text-primary" />
                  <div>
                    <div className="font-bold text-2xl">{rainfall} mm</div>
                    <div className="text-xs text-muted-foreground">Rainfall</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Soil Data */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle>Soil Overview</CardTitle>
                 <Link href="/soil-analysis">
                    <Button variant="ghost" size="sm">View More <ArrowRight className="ml-2 h-4 w-4" /></Button>
                </Link>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <Beaker className="h-6 w-6 text-primary" />
                  <div>
                    <div className="font-bold">N: {soilData.N} kg/ha</div>
                    <div className="text-xs text-muted-foreground">Nitrogen</div>
                  </div>
                </div>
                <div>
                  <div className="font-bold">P: {soilData.P} kg/ha</div>
                  <div className="text-xs text-muted-foreground">Phosphorus</div>
                </div>
                <div>
                  <div className="font-bold">K: {soilData.K} kg/ha</div>
                  <div className="text-xs text-muted-foreground">Potassium</div>
                </div>
                 <div>
                  <div className="font-bold">pH: {soilData.ph}</div>
                  <div className="text-xs text-muted-foreground">pH</div>
                </div>
              </CardContent>
            </Card>

            {/* Farmer News */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Newspaper /> Trending News for Farmers</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-6">
                <div className="flex items-start gap-4">
                    {newsImage1 && <Image src={newsImage1.imageUrl} alt={newsImage1.description} width={150} height={100} className="rounded-md object-cover" data-ai-hint={newsImage1.imageHint} />}
                    <div>
                        <h3 className="font-semibold">New Government Scheme to Boost Organic Farming</h3>
                        <p className="text-sm text-muted-foreground mt-1">The central government announced a new initiative to provide subsidies and technical support for farmers transitioning to organic agriculture.</p>
                         <Button variant="link" className="p-0 h-auto mt-2">Read More</Button>
                    </div>
                </div>
                 <div className="flex items-start gap-4">
                    {newsImage2 && <Image src={newsImage2.imageUrl} alt={newsImage2.description} width={150} height={100} className="rounded-md object-cover" data-ai-hint={newsImage2.imageHint} />}
                    <div>
                        <h3 className="font-semibold">Technology in Agriculture: Drones and AI a 'Game Changer'</h3>
                        <p className="text-sm text-muted-foreground mt-1">Experts discuss how drones for spraying and AI for crop monitoring are revolutionizing farming practices and increasing yields.</p>
                         <Button variant="link" className="p-0 h-auto mt-2">Read More</Button>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    {newsImage3 && <Image src={newsImage3.imageUrl} alt={newsImage3.description} width={150} height={100} className="rounded-md object-cover" data-ai-hint={newsImage3.imageHint} />}
                    <div>
                        <h3 className="font-semibold">Market Watch: Tomato and Onion Prices Expected to Rise</h3>
                        <p className="text-sm text-muted-foreground mt-1">Unseasonal rains in key growing regions are likely to impact the supply chain, leading to a potential increase in market prices for essential vegetables.</p>
                         <Button variant="link" className="p-0 h-auto mt-2">Read More</Button>
                    </div>
                </div>
              </CardContent>
            </Card>

          </div>
        </main>
      </div>
    </div>
  );
}
