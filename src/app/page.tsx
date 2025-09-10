
import Link from 'next/link';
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

export default async function Home() {
  const artworks: Artwork[] = await getArtworks();
  const featuredArtworks = artworks.slice(0, 5);

  return (
    <div className="flex flex-col">
      <section className="relative flex h-[70vh] items-center justify-center w-full overflow-hidden text-white">
        <div className="absolute top-0 left-0 w-full h-full">
            <video
              src="https://videos.pexels.com/video-files/853875/853875-hd_1920_1080_25fps.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover brightness-50"
            />
        </div>
        <div className="relative z-10 flex h-full flex-col items-center justify-center bg-black/30 p-4 text-center w-full">
          <h1 className="font-headline text-5xl font-bold md:text-7xl">Discover Your Next Masterpiece</h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-200">
            Explore a world of creativity and find the perfect artwork that speaks to you.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/gallery">Explore Gallery</Link>
          </Button>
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
