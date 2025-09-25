'use client';

import { useState, useEffect } from 'react';
import { DashboardHeader } from '@/components/dashboard/dashboard-header';
import { SidebarNav } from '@/components/dashboard/sidebar-nav';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Beaker, Thermometer, Droplets, Leaf } from 'lucide-react';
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
const stringToSeed = (str: string) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0; // Convert to 32bit integer
  }
  return Math.abs(hash);
};

export default function SoilAnalysisPage() {
  const [selectedState, setSelectedState] = useState(indianStates[0]);
  const [soilData, setSoilData] = useState({ N: 0, P: 0, K: 0, ph: 0 });

  useEffect(() => {
    // Use the state name to create a consistent seed for randomness
    const seed = stringToSeed(selectedState);
    
    // Function to generate a pseudo-random number from a seed
    let randomSeed = seed;
    const seededRandom = () => {
        const x = Math.sin(randomSeed++) * 10000;
        return x - Math.floor(x);
    };
    
    const newSoilData = {
        N: Math.floor(seededRandom() * 150), // N value between 0-150
        P: Math.floor(seededRandom() * 100), // P value between 0-100
        K: Math.floor(seededRandom() * 100), // K value between 0-100
        ph: parseFloat((4.5 + seededRandom() * 4.5).toFixed(2)) // pH between 4.5 and 9.0
    };

    setSoilData(newSoilData);
  }, [selectedState]); // Re-run effect only when selectedState changes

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
              <CardTitle className="font-headline text-2xl flex items-center gap-2">
                <Beaker className="h-6 w-6 text-primary"/>
                Soil Analysis Data
              </CardTitle>
              <CardDescription>
                Select a state to see its typical soil composition.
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

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Nitrogen (N)</CardTitle>
                    <Leaf className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div id="N" className="text-2xl font-bold">
                      {soilData.N} kg/ha
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Essential for plant growth
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Phosphorus (P)</CardTitle>
                    <Leaf className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div id="P" className="text-2xl font-bold">
                      {soilData.P} kg/ha
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Crucial for root development
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Potassium (K)</CardTitle>
                    <Leaf className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div id="K" className="text-2xl font-bold">
                      {soilData.K} kg/ha
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Improves overall plant health
                    </p>
                  </CardContent>
                </Card>
                 <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Soil pH</CardTitle>
                    <Thermometer className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div id="ph" className="text-2xl font-bold">
                      {soilData.ph}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Acidity or alkalinity level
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
