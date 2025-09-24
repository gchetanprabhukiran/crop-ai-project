'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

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

const formSchema = z.object({
  cropType: z.string().min(2, { message: 'Crop type must be at least 2 characters.' }),
  location: z.string().min(2, { message: 'Location is required.' }),
  predictedYield: z.coerce.number().min(0, { message: 'Yield must be a positive number.' }),
  weatherData: z.string().min(10, { message: 'Weather data is required.' }),
  soilMetrics: z.string().min(10, { message: 'Soil metrics are required.' }),
  historicalData: z.string().min(10, { message: 'Historical data is required.' }),
});

type YieldFormProps = {
  onSubmit: (data: z.infer<typeof formSchema>) => void;
  isPending: boolean;
};

export function YieldForm({ onSubmit, isPending }: YieldFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      cropType: 'Wheat',
      location: 'Telangana',
      predictedYield: 50,
      weatherData: 'Sunny with occasional rain, average temperature 25°C.',
      soilMetrics: 'pH: 6.5, Nitrogen: High, Phosphorus: Medium, Potassium: High',
      historicalData: 'Last year yield was 48 tons/hectare with similar conditions.',
    },
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Yield Prediction Input</CardTitle>
        <CardDescription>Enter the parameters to get your crop yield prediction and recommendations.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <FormField
                control={form.control}
                name="cropType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Crop Type</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Corn, Wheat" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Location</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a location" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {indianStates.map((state) => (
                          <SelectItem key={state} value={state}>{state}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="predictedYield"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Predicted Yield (tons/ha)</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="weatherData"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Weather Data</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Describe current and forecasted weather..." {...field} rows={3} />
                  </FormControl>
                  <FormDescription>Provide details like temperature, rainfall, and humidity.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="soilMetrics"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Soil Metrics</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Describe soil properties..." {...field} rows={3} />
                  </FormControl>
                  <FormDescription>Include pH, N, P, K levels, and soil type.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="historicalData"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Historical Data</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Describe past performance..." {...field} rows={3} />
                  </FormControl>
                  <FormDescription>Information about past yields, pest issues, etc.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isPending} className="w-full bg-primary hover:bg-primary/90 md:w-auto">
              {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Get AI Insights
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
