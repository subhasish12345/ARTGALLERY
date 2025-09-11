import Link from 'next/link';
import HeroVideo from '@/components/hero-video';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import { ArtworkCard } from '@/components/artwork-card';
import { getArtworks } from '@/lib/data';
import type { Artwork } from '@/lib/types';
import { RainEffect } from '@/components/rain-effect';
import { BubbleEffect } from '@/components/bubble-effect';

export default async function Home() {
  const artworks: Artwork[] = await getArtworks();
  const featuredArtworks = artworks.slice(0, 5);

  return (
    <div className="flex flex-col">
      <section className="relative flex h-[70vh] items-center justify-center w-full overflow-hidden text-white">
        <div className="absolute top-0 left-0 w-full h-full">
          <HeroVideo />
        </div>
        {/* Gradient overlay below effects */}
        <div className="absolute inset-0 z-[4] bg-gradient-to-b from-black/60 via-black/40 to-black/10" />
        <RainEffect />
        <BubbleEffect />
        <div className="relative z-20 flex h-full w-full items-center justify-center p-4 text-center">
          <div className="mx-auto max-w-3xl">
            <h1 className="font-headline text-5xl md:text-7xl font-bold text-shadow-lg">Discover Your Next Masterpiece</h1>
            <p className="mt-4 text-lg text-gray-200">
              Explore a world of creativity and find the perfect artwork that speaks to you.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/gallery">Explore Gallery</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="backdrop-blur bg-background/50 border-white/20 text-white hover:bg-white/10">
                <Link href="/recommendations">Try AI Recommendations</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 relative bg-background">
        <div className="absolute inset-0 z-0 bg-gradient-to-tr from-primary/10 via-transparent to-accent/10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="font-headline mb-12 text-center text-4xl font-bold">Featured Artworks</h2>
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {featuredArtworks.map((artwork) => (
                <CarouselItem key={artwork.id} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <ArtworkCard artwork={artwork} />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="ml-12 hidden sm:flex" />
            <CarouselNext className="mr-12 hidden sm:flex" />
          </Carousel>
        </div>
      </section>
    </div>
  );
}
