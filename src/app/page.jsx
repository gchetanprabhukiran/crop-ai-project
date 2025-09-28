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
import { useTranslation } from '@/context/language-provider';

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
  const { t } = useTranslation();

  // Weather State
  const [temperature, setTemperature] = useState(28);
  const [humidity, setHumidity] = useState(55);
  const [rainfall, setRainfall] = useState(12);

  // Soil State
  const [soilData, setSoilData] = useState({ N: 85, P: 45, K: 180, ph: 7.1 });
  
  const newsImage1 = PlaceHolderImages.find(p => p.id === 'trending-news');
  const newsImage2 = PlaceHolderImages.find(p => p.id === 'farm-hero');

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
        <div className="flex h-full max-h-screen flex-col gap-2">
            <SidebarNav />
        </div>
      </aside>
      <div className="flex flex-col">
        <DashboardHeader />
        <main className="flex flex-1 flex-col gap-4 overflow-auto p-4 lg:gap-6 lg:p-6">
          <div className="flex items-center">
            <h1 className="text-lg font-semibold md:text-2xl">{t('dashboard.title')}</h1>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Quick Actions */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle>{t('dashboard.quick_actions')}</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4">
                <Link href="/crop-recommendation">
                  <Button className="w-full justify-start gap-2">
                    <Leaf /> {t('dashboard.crop_recommendation')}
                  </Button>
                </Link>
                <Link href="/pest-diagnosis">
                  <Button className="w-full justify-start gap-2">
                    <Bug /> {t('dashboard.pest_diagnosis')}
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Weather Card */}
            <Card className="lg:col-span-2">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle>{t('dashboard.live_weather')}</CardTitle>
                <Link href="/weather">
                    <Button variant="ghost" size="sm">{t('dashboard.view_more')} <ArrowRight className="ml-2 h-4 w-4" /></Button>
                </Link>
              </CardHeader>
              <CardContent className="grid grid-cols-3 gap-4">
                <div className="flex items-center gap-2">
                  <Thermometer className="h-6 w-6 text-primary" />
                  <div>
                    <div className="font-bold text-2xl">{temperature}°C</div>
                    <div className="text-xs text-muted-foreground">{t('dashboard.temperature')}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Droplets className="h-6 w-6 text-primary" />
                  <div>
                    <div className="font-bold text-2xl">{humidity}%</div>
                    <div className="text-xs text-muted-foreground">{t('dashboard.humidity')}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Umbrella className="h-6 w-6 text-primary" />
                  <div>
                    <div className="font-bold text-2xl">{rainfall} mm</div>
                    <div className="text-xs text-muted-foreground">{t('dashboard.rainfall')}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Soil Data */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle>{t('dashboard.soil_overview')}</CardTitle>
                 <Link href="/soil-analysis">
                    <Button variant="ghost" size="sm">{t('dashboard.view_more')} <ArrowRight className="ml-2 h-4 w-4" /></Button>
                </Link>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <Beaker className="h-6 w-6 text-primary" />
                  <div>
                    <div className="font-bold">N: {soilData.N} kg/ha</div>
                    <div className="text-xs text-muted-foreground">{t('dashboard.nitrogen')}</div>
                  </div>
                </div>
                <div>
                  <div className="font-bold">P: {soilData.P} kg/ha</div>
                  <div className="text-xs text-muted-foreground">{t('dashboard.phosphorus')}</div>
                </div>
                <div>
                  <div className="font-bold">K: {soilData.K} kg/ha</div>
                  <div className="text-xs text-muted-foreground">{t('dashboard.potassium')}</div>
                </div>
                 <div>
                  <div className="font-bold">pH: {soilData.ph}</div>
                  <div className="text-xs text-muted-foreground">{t('dashboard.ph')}</div>
                </div>
              </CardContent>
            </Card>

            {/* Farmer News */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Newspaper /> {t('dashboard.trending_news')}</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-6">
                <div className="flex items-start gap-4">
                    {newsImage1 && <Image src={newsImage1.imageUrl} alt={newsImage1.description} width={150} height={100} className="rounded-md object-cover" data-ai-hint={newsImage1.imageHint} />}
                    <div>
                        <h3 className="font-semibold">{t('dashboard.news1_title')}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{t('dashboard.news1_desc')}</p>
                         <Button variant="link" className="p-0 h-auto mt-2">{t('dashboard.read_more')}</Button>
                    </div>
                </div>
                 <div className="flex items-start gap-4">
                    {newsImage2 && <Image src={newsImage2.imageUrl} alt={newsImage2.description} width={150} height={100} className="rounded-md object-cover" data-ai-hint={newsImage2.imageHint} />}
                    <div>
                        <h3 className="font-semibold">{t('dashboard.news2_title')}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{t('dashboard.news2_desc')}</p>
                         <Button variant="link" className="p-0 h-auto mt-2">{t('dashboard.read_more')}</Button>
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
