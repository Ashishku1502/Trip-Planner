'use client';

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import type { GenerateInitialItineraryOutput } from '@/ai/flows/generate-initial-itinerary'
import { Utensils, Plane, Hotel, Coins, Lightbulb, Map, Milestone, Luggage } from "lucide-react"
import { Button } from "@/components/ui/button";

type ItineraryItem = {
  day: number;
  title: string;
  activities: {
    time: string;
    description: string;
    details: string;
  }[];
};
type TransportItem = { type: string; details: string; provider: string; };
type AccommodationItem = { name: string; type: string; price_range: string; booking_link: string; };
type FoodItem = { name: string; cuisine: string; notes: string; };

const parseJsonSafe = (jsonString: string, fallback: any = null) => {
  if (typeof jsonString !== 'string' || jsonString.trim() === '') {
    return Array.isArray(fallback) ? fallback : [fallback].filter(Boolean);
  }
  try {
    // Attempt to clean the JSON string by removing control characters and extra whitespace.
    const cleanedJsonString = jsonString
      .replace(/[\x00-\x1F\x7F-\x9F]/g, "") // Remove control characters
      .replace(/\\n/g, "\\n") // Keep escaped newlines
      .trim();

    const data = JSON.parse(cleanedJsonString);
    // Ensure the output is always an array, even if the parsed data is a single object.
    return Array.isArray(data) ? data : [data];
  } catch (error) {
    console.error("Failed to parse JSON:", error, "Raw string:", jsonString);
    // Return the fallback if parsing fails, ensuring it's an array.
    return Array.isArray(fallback) ? fallback : [fallback].filter(Boolean);
  }
};

export function ItineraryDisplay({ result }: { result: GenerateInitialItineraryOutput }) {
  try {
    const itinerary: ItineraryItem[] = parseJsonSafe(result.itinerary, []);
    const transport: TransportItem[] = parseJsonSafe(result.transport, []);
    const accommodation: AccommodationItem[] = parseJsonSafe(result.accommodation, []);
    const food: FoodItem[] = parseJsonSafe(result.food, []);

    return (
      <Card className="w-full mt-12 border-2 border-primary/20 shadow-xl">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-3">
            <Luggage className="w-10 h-10 text-primary"/>
            <CardTitle className="text-3xl font-bold font-headline">
              Your Custom Itinerary
            </CardTitle>
          </div>
          <CardDescription className="text-base">
            Here is your personalized trip plan. Get ready for an unforgettable adventure!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="itinerary" className="w-full">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-6">
              <TabsTrigger value="itinerary"><Map className="mr-2 h-4 w-4"/>Itinerary</TabsTrigger>
              <TabsTrigger value="transport"><Plane className="mr-2 h-4 w-4"/>Transport</TabsTrigger>
              <TabsTrigger value="accommodation"><Hotel className="mr-2 h-4 w-4"/>Stays</TabsTrigger>
              <TabsTrigger value="food"><Utensils className="mr-2 h-4 w-4"/>Food</TabsTrigger>
              <TabsTrigger value="budget"><Coins className="mr-2 h-4 w-4"/>Budget</TabsTrigger>
              <TabsTrigger value="tips"><Lightbulb className="mr-2 h-4 w-4"/>Tips</TabsTrigger>
            </TabsList>

            <TabsContent value="itinerary" className="mt-6">
              <div className="space-y-8">
                {itinerary.length > 0 ? itinerary.map((day) => (
                  <Card key={day.day} className="overflow-hidden">
                    <CardHeader className="bg-muted/50">
                      <CardTitle>Day {day.day}: {day.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="relative p-6 before:absolute before:top-0 before:left-6 before:h-full before:w-0.5 before:bg-border">
                        {Array.isArray(day.activities) && day.activities.map((activity, index) => (
                          <div key={index} className="relative pl-8 mb-8 last:mb-0">
                            <div className="absolute -left-[1.05rem] top-1 h-8 w-8 bg-background border-2 border-primary rounded-full flex items-center justify-center">
                              <Milestone className="h-4 w-4 text-primary"/>
                            </div>
                            <p className="font-semibold text-primary">{activity.time}</p>
                            <h4 className="font-semibold mt-1 text-lg">{activity.description}</h4>
                            <p className="text-muted-foreground text-sm mt-1">{activity.details}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )) : <p className="text-center text-muted-foreground py-8">No itinerary details provided.</p>}
              </div>
            </TabsContent>
            
            <TabsContent value="transport" className="mt-6">
              <div className="grid gap-4 md:grid-cols-2">
                {transport.length > 0 ? transport.map((item, i) => (
                  <Card key={i}>
                    <CardHeader>
                      <CardTitle className="text-lg">{item.type}</CardTitle>
                      {item.provider && <CardDescription>Provider: {item.provider}</CardDescription>}
                    </CardHeader>
                    <CardContent>
                      <p>{item.details}</p>
                    </CardContent>
                  </Card>
                )) : <p className="text-center text-muted-foreground py-8">No transportation details provided.</p>}
              </div>
            </TabsContent>

            <TabsContent value="accommodation" className="mt-6">
               <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {accommodation.length > 0 ? accommodation.map((item, i) => (
                  <Card key={i}>
                    <CardHeader>
                      <CardTitle className="text-lg">{item.name}</CardTitle>
                      <CardDescription>{item.type} - {item.price_range}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      {item.booking_link && (
                        <Button asChild className="w-full">
                          <a href={item.booking_link} target="_blank" rel="noopener noreferrer">View & Book</a>
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                )) : <p className="text-center text-muted-foreground py-8">No accommodation details provided.</p>}
              </div>
            </TabsContent>

            <TabsContent value="food" className="mt-6">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {food.length > 0 ? food.map((item, i) => (
                  <Card key={i}>
                    <CardHeader>
                      <CardTitle className="text-lg">{item.name}</CardTitle>
                      {item.cuisine && <CardDescription>{item.cuisine}</CardDescription>}
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{item.notes}</p>
                    </CardContent>
                  </Card>
                )) : <p className="text-center text-muted-foreground py-8">No food recommendations provided.</p>}
              </div>
            </TabsContent>

            <TabsContent value="budget" className="mt-6">
              <Card className="text-center">
                <CardHeader>
                  <CardTitle>Estimated Trip Cost</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold text-primary">{result.cost_estimate || 'Not available'}</p>
                  <p className="text-muted-foreground mt-2">This is an approximate range and can vary based on your choices and booking time.</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="tips" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Travel Tips</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-none text-muted-foreground">
                   {result.tips ? result.tips.split('\n').map((line, i) => <p key={i}>{line}</p>) : <p>No tips provided.</p>}
                </CardContent>
              </Card>
            </TabsContent>
            
          </Tabs>
        </CardContent>
      </Card>
    );
  } catch(e) {
    console.error("Failed to render itinerary data:", e);
    return (
      <Card className="w-full mt-12 bg-destructive/10 border-destructive">
        <CardHeader>
          <CardTitle>Something Went Wrong</CardTitle>
          <CardDescription>We couldn't process the itinerary from the AI. This can happen occasionally. Please try generating it again. If the problem persists, here's the raw data for debugging:</CardDescription>
        </CardHeader>
        <CardContent>
          <pre className="mt-4 p-4 bg-muted rounded-md overflow-x-auto text-sm">
            <code>{JSON.stringify(result, null, 2)}</code>
          </pre>
        </CardContent>
      </Card>
    )
  }
}
