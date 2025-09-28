'use client';

import { useState, useEffect } from 'react';
import { DashboardHeader } from '@/components/dashboard/dashboard-header';
import { SidebarNav } from '@/components/dashboard/sidebar-nav';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Thermometer, Droplets, Umbrella } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
  "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim",
  "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand",
  "West Bengal", "Andaman and Nicobar Islands", "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir",
  "Ladakh", "Lakshadweep", "Puducherry"
];

// Simple hashing function to get a seed from a string
const stringToSeed = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0; // Convert to 32bit integer
  }
  return Math.abs(hash);
};


export default function WeatherPage() {
  const [selectedState, setSelectedState] = useState(indianStates[0]);
  const [temperature, setTemperature] = useState(25);
  const [humidity, setHumidity] = useState(40);
  const [rainfall, setRainfall] = useState(0);

  useEffect(() => {
    const updateWeatherData = () => {
      // Use the state name to create a consistent-ish seed for randomness
      const seed = stringToSeed(selectedState);
      const randomFactor = (seed % 100) / 100; // 0 to 0.99
      
      // Base values
      let baseTemp = 20;
      let baseHumidity = 30;
      let baseRainfall = 5;

      // Adjust base values based on a pseudo-random factor from the state name
      baseTemp += randomFactor * 15; // Temp varies more
      baseHumidity += randomFactor * 30;
      baseRainfall += randomFactor * 50;

      // Add a small, fast-changing random value
      setTemperature(Math.floor(baseTemp + Math.random() * 5));
      setHumidity(Math.floor(baseHumidity + Math.random() * 15));
      setRainfall(Math.floor(baseRainfall + Math.random() * 20));
    };

    updateWeatherData(); // Initial update
    const interval = setInterval(updateWeatherData, 10000);

    // Clean up the interval on component unmount or when state changes
    return () => clearInterval(interval);
  }, [selectedState]); // Re-run effect when selectedState changes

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
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Live Weather Conditions</CardTitle>
              <CardDescription>
                Select a state to see its current weather conditions. Data updates every 10 seconds.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="mb-2 block text-sm font-medium">Location</label>
                <Select value={selectedState} onValueChange={setSelectedState}>
                  <SelectTrigger className="w-full md:w-[280px]">
                    <SelectValue placeholder="Select a state" />
                  </SelectTrigger>
                  <SelectContent>
                    {indianStates.map((state) => (
                      <SelectItem key={state} value={state}>{state}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Rainfall</CardTitle>
                    <Umbrella className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div id="rainfall" className="text-2xl font-bold">
                      {rainfall} mm
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Recent precipitation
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
