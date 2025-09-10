
import Image from 'next/image';
import Link from 'next/link';
import type { Artwork } from '@/lib/types';
import { Card, CardContent, CardFooter } from '@/components/ui/card';

interface ArtworkCardProps {
  artwork: Artwork;
}

export function ArtworkCard({ artwork }: ArtworkCardProps) {
  return (
    <Link href={`/artwork/${artwork.id}`} className="group block">
      <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 h-full flex flex-col">
        <CardContent className="p-0 flex-grow">
          <div className="relative aspect-[3/4] w-full overflow-hidden">
            <Image
              src={artwork.images[0].url}
              alt={artwork.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              style={{objectFit:"cover"}}
              className="transition-transform duration-500 group-hover:scale-110"
              data-ai-hint={artwork.images[0].hint}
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
