"use client"

import { useState } from "react"
import type { GenerateInitialItineraryOutput } from "@/ai/flows/generate-initial-itinerary"
import { generateItineraryAction } from "@/app/actions"
import type { FormSchema } from "@/lib/schemas"
import { ItineraryForm } from "@/components/wanderwise/itinerary-form"
import { ItineraryDisplay } from "@/components/wanderwise/itinerary-display"
import { Header } from "@/components/wanderwise/header"
import Image from "next/image"
import { useToast } from "@/hooks/use-toast"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  const [itineraryResult, setItineraryResult] = useState<GenerateInitialItineraryOutput | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const { toast } = useToast()
  
  const heroImage = PlaceHolderImages.find(p => p.id === 'travel-hero');

  async function onSubmit(values: FormSchema) {
    setIsGenerating(true)
    setItineraryResult(null)
    
    const result = await generateItineraryAction(values)
    
    setIsGenerating(false)

    if (result.success && result.data) {
      setItineraryResult(result.data)
      const resultsEl = document.getElementById('results');
      if (resultsEl) {
        resultsEl.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: result.error || "There was a problem with your request.",
      })
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <section className="w-full pt-16">
          <div className="container px-4 md:px-6">
            <div className="relative w-full h-[50vh] min-h-[400px] rounded-lg overflow-hidden mt-4">
                {heroImage && <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={heroImage.imageHint}
                    priority
                />}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 md:p-12 text-white">
                    <h1 className="text-4xl md:text-6xl font-bold font-headline drop-shadow-lg">
                        Your Next Adventure, Intelligently Planned
                    </h1>
                    <p className="mt-4 max-w-2xl text-lg text-gray-200 drop-shadow-md">
                        Tell us your travel dreams, and WanderWise will craft a personalized itinerary just for you.
                    </p>
                </div>
            </div>

            <div id="form" className="mt-[-80px] relative z-10 mb-12">
                <div className="bg-card p-6 md:p-10 rounded-lg shadow-2xl max-w-5xl mx-auto">
                    <ItineraryForm onSubmit={onSubmit} isGenerating={isGenerating} />
                </div>
            </div>
          </div>
        </section>

        {isGenerating && (
          <div className="flex justify-center items-center py-24">
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary"></div>
              <h3 className="text-xl font-semibold">Crafting Your Perfect Journey</h3>
              <p className="text-muted-foreground">Our AI is exploring the best options for you. Please wait a moment.</p>
            </div>
          </div>
        )}

        {itineraryResult && (
          <section className="w-full py-12 md:py-16" id="results">
            <div className="container px-4 md:px-6">
              <ItineraryDisplay result={itineraryResult} />
            </div>
          </section>
        )}
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t bg-card">
        <p className="text-xs text-muted-foreground">&copy; 2024 WanderWise. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4 text-muted-foreground" prefetch={false}>
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4 text-muted-foreground" prefetch={false}>
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
