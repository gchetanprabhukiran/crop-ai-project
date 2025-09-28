'use client';

import { useState, useEffect } from 'react';
import { DashboardHeader } from '@/components/dashboard/dashboard-header';
import { SidebarNav } from '@/components/dashboard/sidebar-nav';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Beaker, Leaf } from 'lucide-react';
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

const soilTypes = {
  "Alluvial Soil": { N: [80, 150], P: [20, 50], K: [150, 250], ph: [6.5, 8.0] },
  "Black Soil":    { N: [60, 100], P: [30, 60], K: [200, 300], ph: [7.2, 8.5] },
  "Red Soil":      { N: [20, 50],  P: [10, 30], K: [50, 100],  ph: [5.5, 7.0] },
  "Laterite Soil": { N: [10, 40],  P: [5, 20],  K: [30, 80],   ph: [4.5, 6.2] },
  "Arid Soil":     { N: [10, 30],  P: [10, 30], K: [100, 150], ph: [7.0, 9.0] },
};
const soilTypeKeys = Object.keys(soilTypes);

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

const getRandomInt = (min, max, seededRandom) => {
    return Math.floor(seededRandom() * (max - min + 1)) + min;
};

const getRandomFloat = (min, max, seededRandom) => {
    return parseFloat((seededRandom() * (max - min) + min).toFixed(2));
}

export default function SoilAnalysisPage() {
  const [selectedState, setSelectedState] = useState(indianStates[0]);
  const [selectedSoilType, setSelectedSoilType] = useState(soilTypeKeys[0]);
  const [soilData, setSoilData] = useState({ N: 0, P: 0, K: 0, ph: 0 });

  useEffect(() => {
    // Use the state and soil type to create a consistent seed for randomness
    const seed = stringToSeed(selectedState + selectedSoilType);
    
    // Function to generate a pseudo-random number from a seed
    let randomSeed = seed;
    const seededRandom = () => {
        const x = Math.sin(randomSeed++) * 10000;
        return x - Math.floor(x);
    };

    // Generate data based on the selected soil type's ranges
    const ranges = soilTypes[selectedSoilType];
    const newSoilData = {
        N: getRandomInt(ranges.N[0], ranges.N[1], seededRandom),
        P: getRandomInt(ranges.P[0], ranges.P[1], seededRandom),
        K: getRandomInt(ranges.K[0], ranges.K[1], seededRandom),
        ph: getRandomFloat(ranges.ph[0], ranges.ph[1], seededRandom),
    };

    setSoilData(newSoilData);
  }, [selectedState, selectedSoilType]); // Re-run effect when state or soil type changes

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
              <CardTitle className="font-headline text-2xl flex items-center gap-2">
                <Beaker className="h-6 w-6 text-primary"/>
                Soil Analysis Data
              </CardTitle>
              <CardDescription>
                Select a location and soil type to see a simulation of its typical composition.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-wrap gap-4 items-end">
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
                <div>
                   <label className="mb-2 block text-sm font-medium">Soil Type</label>
                   <Select value={selectedSoilType} onValueChange={(value) => setSelectedSoilType(value)}>
                    <SelectTrigger className="w-full md:w-[280px]">
                      <SelectValue placeholder="Select a soil type" />
                    </SelectTrigger>
                    <SelectContent>
                      {soilTypeKeys.map((type) => (
                        <SelectItem key={type} value={type}>{type}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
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
                    <Beaker className="h-4 w-4 text-muted-foreground" />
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

          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl flex items-center gap-2">
                Common Fertilizer Information
              </CardTitle>
              <CardDescription>
                Understand which fertilizers supply key nutrients for your soil.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li className="flex items-start gap-4">
                  <strong className="w-40 font-semibold text-foreground">Urea</strong>
                  <span>Primarily provides <strong className="text-primary">Nitrogen (N)</strong>. It's one of the most concentrated nitrogenous fertilizers.</span>
                </li>
                <li className="flex items-start gap-4">
                  <strong className="w-40 font-semibold text-foreground">Diammonium Phosphate (DAP)</strong>
                  <span>A source of both <strong className="text-primary">Phosphorus (P)</strong> and <strong className="text-primary">Nitrogen (N)</strong>.</span>
                </li>
                <li className="flex items-start gap-4">
                  <strong className="w-40 font-semibold text-foreground">Muriate of Potash (MOP)</strong>
                  <span>The most common source of <strong className="text-primary">Potassium (K)</strong> for agriculture.</span>
                </li>
                <li className="flex items-start gap-4">
                  <strong className="w-40 font-semibold text-foreground">Single Superphosphate (SSP)</strong>
                  <span>Provides <strong className="text-primary">Phosphorus (P)</strong> and also contains valuable secondary nutrients like sulphur and calcium.</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
