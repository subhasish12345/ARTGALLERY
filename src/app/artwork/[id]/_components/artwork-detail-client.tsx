
"use client";

import Image from 'next/image';
import Link from 'next/link';
import type { Artwork, Artist } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/hooks/use-cart';
import { useToast } from '@/hooks/use-toast';

interface ArtworkDetailClientProps {
    artwork: Artwork;
    artist: Artist | null;
}

export function ArtworkDetailClient({ artwork, artist }: ArtworkDetailClientProps) {
  const { addItem } = useCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    addItem(artwork);
    toast({
      title: "Added to Cart",
      description: `"${artwork.title}" has been added to your cart.`,
    });
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
        <div className="rounded-lg bg-card p-4 shadow-xl">
          <div className="relative aspect-[3/4] w-full">
            <Image
              src={artwork.images[0].url}
              alt={artwork.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              style={{objectFit:"contain"}}
              className="rounded-md"
              data-ai-hint={artwork.images[0].hint}
            />
          </div>
        </div>
        <div>
          <h1 className="font-headline text-5xl font-bold">{artwork.title}</h1>
          <div className="my-4">
            <Link href={`/artist/${artwork.sellerId}`} className="group inline-flex items-center gap-3">
              {artist && (
                <Avatar>
                  <AvatarImage src={artist.imageUrl} alt={artist.name} data-ai-hint={artist.imageHint} />
                  <AvatarFallback>{artist.name.charAt(0)}</AvatarFallback>
                </Avatar>
              )}
              <span className="text-xl font-medium text-muted-foreground group-hover:text-foreground">
                {artwork.artistName}
              </span>
            </Link>
          </div>

          <p className="mt-6 text-lg">{artwork.description}</p>
          
          <div className="my-6 flex flex-wrap gap-2">
            <Badge variant="secondary">{artwork.year}</Badge>
            <Badge variant="secondary">{artwork.medium}</Badge>
            <Badge variant="secondary">{artwork.style}</Badge>
            <Badge variant="secondary">{artwork.dimensions}</Badge>
          </div>

          <Separator className="my-8" />
          
          <div className="flex items-center justify-between">
            <p className="font-headline text-4xl text-accent">
              ${artwork.price.toLocaleString()}
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90" onClick={handleAddToCart}>
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
