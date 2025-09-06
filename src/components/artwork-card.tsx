import Image from 'next/image';
import Link from 'next/link';
import type { Artwork } from '@/lib/types';
import { Card, CardContent, CardFooter } from '@/components/ui/card';

interface ArtworkCardProps {
  artwork: Artwork;
}

export function ArtworkCard({ artwork }: ArtworkCardProps) {
  return (
    <Link href={`/artwork/${artwork.id}`}>
      <Card className="overflow-hidden transition-shadow duration-300 hover:shadow-xl h-full flex flex-col">
        <CardContent className="p-0 flex-grow">
          <div className="relative aspect-[3/4] w-full">
            <Image
              src={artwork.imageUrl}
              alt={artwork.title}
              fill
              style={{objectFit:"cover"}}
              className="transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={artwork.imageHint}
            />
          </div>
        </CardContent>
        <CardFooter className="flex-col items-start p-4 bg-card">
          <h3 className="font-headline text-lg font-semibold">{artwork.title}</h3>
          <p className="text-sm text-muted-foreground">{artwork.artistName}</p>
          <p className="mt-2 font-semibold text-accent">${artwork.price.toLocaleString()}</p>
        </CardFooter>
      </Card>
    </Link>
  );
}
