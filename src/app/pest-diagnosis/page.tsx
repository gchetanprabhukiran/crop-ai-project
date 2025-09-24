'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Upload, X, Wand2, Bug, Lightbulb, Recycle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { SidebarNav } from '@/components/dashboard/sidebar-nav';
import { DashboardHeader } from '@/components/dashboard/dashboard-header';
import { Skeleton } from '@/components/ui/skeleton';

// Dummy placeholder function
// In the next step, we will replace this with a real server action
async function getPestDiagnosis(formData: FormData): Promise<{ data: any | null, error: string | null }> {
    console.log("Form data submitted", {
        fileName: formData.get('image') ? (formData.get('image') as File).name : 'No file',
        description: formData.get('description')
    });
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Dummy error simulation
    const shouldError = Math.random() > 0.8;
    if (shouldError) {
        return { data: null, error: 'Failed to analyze image. Please try again.' };
    }

    // Dummy success response
    return {
        data: {
            isPlant: true,
            isHealthy: false,
            diagnosis: "It appears to be a case of Powdery Mildew, a common fungal disease.",
            treatment: [
                "Increase air circulation around the plants.",
                "Remove and destroy all infected plant parts.",
                "Apply a fungicide, such as neem oil or a potassium bicarbonate solution."
            ]
        },
        error: null,
    };
}


export default function PestDiagnosisPage() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [description, setDescription] = useState<string>('');
  const [isPending, setIsPending] = useState(false);
  const [aiData, setAiData] = useState<any | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if(file.size > 4 * 1024 * 1024) {
        toast({
            variant: "destructive",
            title: "Image too large",
            description: "Please select an image smaller than 4MB.",
        });
        return;
      }
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    setImageFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!imageFile) {
        toast({
            variant: "destructive",
            title: "No Image Selected",
            description: "Please upload an image of the plant for diagnosis.",
        });
      return;
    }

    setIsPending(true);
    setAiData(null);

    const formData = new FormData();
    formData.append('image', imageFile);
    formData.append('description', description);

    // In a future step, we will implement this action
    // const { data, error } = await getPestDiagnosis(formData);

    // For now, using the dummy function
    const { data, error } = await getPestDiagnosis(formData);

    if (error) {
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: error,
      });
    } else {
      setAiData(data);
    }

    setIsPending(false);
  };
  
  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <aside className="hidden border-r bg-sidebar text-sidebar-foreground md:block">
        <SidebarNav />
      </aside>
      <div className="flex flex-col">
        <DashboardHeader />
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl flex items-center gap-2">
                <Bug className="h-6 w-6 text-primary" />
                Pest & Disease Diagnosis
              </CardTitle>
              <CardDescription>
                Upload a photo of an affected plant, and our AI will help you identify the issue and suggest solutions.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                     <label className="font-medium">Plant Image</label>
                     {imagePreview ? (
                      <div className="relative">
                        <Image
                          src={imagePreview}
                          alt="Plant preview"
                          width={500}
                          height={400}
                          className="rounded-lg object-cover w-full aspect-video"
                        />
                        <Button
                          type="button"
                          variant="destructive"
                          size="icon"
                          className="absolute top-2 right-2 h-7 w-7"
                          onClick={handleRemoveImage}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ) : (
                      <div
                        className="flex justify-center items-center flex-col gap-2 w-full h-48 border-2 border-dashed rounded-lg cursor-pointer"
                        onClick={() => fileInputRef.current?.click()}
                      >
                         <Upload className="h-8 w-8 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">Click to upload an image</p>
                        <p className="text-xs text-muted-foreground">PNG, JPG, or WEBP up to 4MB</p>
                      </div>
                    )}
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleImageChange}
                      className="hidden"
                      accept="image/png, image/jpeg, image/webp"
                    />
                  </div>
                  <div className="space-y-2 flex flex-col">
                    <label htmlFor="description" className="font-medium">Problem Description</label>
                    <Textarea
                      id="description"
                      placeholder="e.g., 'White powdery spots on the leaves of my squash plant.' You can also describe the plant's environment or recent changes."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="flex-grow"
                      rows={8}
                    />
                  </div>
                </div>
                 <Button type="submit" disabled={isPending || !imageFile} className="w-full md:w-auto">
                    {isPending && <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />}
                    <Wand2 className="mr-2 h-4 w-4" />
                    Analyze Plant
                </Button>
              </form>
            </CardContent>
          </Card>
          
          {isPending && <LoadingState />}
          {aiData && <DiagnosisResult data={aiData} />}
          {!isPending && !aiData && <InitialState />}
          
        </main>
      </div>
    </div>
  );
}

function LoadingState() {
    return (
        <div className="mt-8 space-y-4">
            <Skeleton className="h-8 w-1/3" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-8 w-1/4" />
            <Skeleton className="h-32 w-full" />
        </div>
    );
}

function DiagnosisResult({ data }: { data: any }) {
    if (!data.isPlant) {
        return (
            <Alert variant="destructive" className="mt-8">
                <AlertTitle>Not a Plant</AlertTitle>
                <AlertDescription>
                    The AI could not identify a plant in the image. Please try another photo.
                </AlertDescription>
            </Alert>
        );
    }
    
    if (data.isHealthy) {
        return (
            <Alert className="mt-8 border-green-500 text-green-700">
                <AlertTitle className="text-green-800">Plant is Healthy!</AlertTitle>
                <AlertDescription>
                    The AI analysis indicates that your plant appears to be healthy.
                </AlertDescription>
            </Alert>
        );
    }

    return (
        <Card className="mt-8">
            <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center gap-2">
                    <Bug className="w-6 h-6 text-destructive"/>
                    Diagnosis: {data.diagnosis}
                </CardTitle>
                <CardDescription>
                    Based on the provided image and description, here is the AI's analysis.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <h3 className="font-semibold text-lg flex items-center gap-2 mb-2">
                        <Lightbulb className="w-5 h-5 text-primary" />
                        Reasoning
                    </h3>
                    <p className="text-muted-foreground">{data.reasoning || "The visual evidence and your description point towards this diagnosis."}</p>
                </div>
                <div>
                    <h3 className="font-semibold text-lg flex items-center gap-2 mb-2">
                        <Recycle className="w-5 h-5 text-primary" />
                        Recommended Treatment
                    </h3>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                        {data.treatment.map((step: string, index: number) => (
                            <li key={index}>{step}</li>
                        ))}
                    </ul>
                </div>
            </CardContent>
        </Card>
    );
}

function InitialState() {
  return (
    <div className="mt-8 text-center p-8 border border-dashed rounded-lg">
      <Wand2 className="mx-auto h-12 w-12 text-muted-foreground" />
      <h3 className="mt-4 text-lg font-medium">Ready for Diagnosis</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Your AI analysis results will appear here once you submit a plant for diagnosis.
      </p>
    </div>
  );
}
