
"use client";

import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getArtworkById, getArtistById } from '@/lib/data';
import type { Artwork, Artist } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { useEffect, useState } from 'react';
import { useCart } from '@/hooks/use-cart';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

export default function ArtworkPage({ params }: { params: { id:string } }) {
  const [artwork, setArtwork] = useState<Artwork | null>(null);
  const [artist, setArtist] = useState<Artist | null>(null);
  const [loading, setLoading] = useState(true);
  
  const { addItem } = useCart();
  const { toast } = useToast();

  useEffect(() => {
    const fetchArtworkData = async () => {
      setLoading(true);
      const fetchedArtwork = await getArtworkById(params.id);
      if (fetchedArtwork) {
        setArtwork(fetchedArtwork);
        const fetchedArtist = await getArtistById(fetchedArtwork.sellerId);
        setArtist(fetchedArtist || null);
      }
      setLoading(false);
    };

    fetchArtworkData();
  }, [params.id]);

  const handleAddToCart = () => {
    if (artwork) {
      addItem(artwork);
      toast({
        title: "Added to Cart",
        description: `"${artwork.title}" has been added to your cart.`,
      });
    }
  };

  if (loading) {
    return (
       <div className="flex h-[80vh] items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    )
  }

  if (!artwork) {
    return notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
        <div className="rounded-lg bg-card p-4 shadow-xl">
          <div className="relative aspect-[3/4] w-full">
            <Image
              src={artwork.images[0].url}
              alt={artwork.title}
              fill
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
