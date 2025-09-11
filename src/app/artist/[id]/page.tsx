
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getArtistById, getArtworksByArtist } from '@/lib/data';
import { ArtworkCard } from '@/components/artwork-card';
import { Button } from '@/components/ui/button';
import { Twitter, Instagram, Globe } from 'lucide-react';

export default async function ArtistPage({ params }: { params: { id: string } }) {
  const artist = await getArtistById(params.id);

  if (!artist) {
    notFound();
  }

  const artworks = await getArtworksByArtist(artist.id);

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="mb-12 flex flex-col items-center gap-8 md:flex-row">
        <div className="relative h-48 w-48 flex-shrink-0">
          <Image
            src={artist.imageUrl}
            alt={artist.name}
            fill
            style={{objectFit:"cover"}}
            className="rounded-full shadow-lg"
            data-ai-hint={artist.imageHint}
          />
        </div>
        <div className="text-center md:text-left">
          <h1 className="font-headline text-5xl font-bold">{artist.name}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{artist.bio}</p>
          <div className="mt-6 flex justify-center space-x-4 md:justify-start">
            {artist.socials.twitter && (
              <Button variant="outline" size="icon" asChild>
                <Link href={artist.socials.twitter} target="_blank">
                  <Twitter className="h-5 w-5" />
                </Link>
              </Button>
            )}
            {artist.socials.instagram && (
              <Button variant="outline" size="icon" asChild>
                <Link href={artist.socials.instagram} target="_blank">
                  <Instagram className="h-5 w-5" />
                </Link>
              </Button>
            )}
            {artist.socials.website && (
              <Button variant="outline" size="icon" asChild>
                <Link href={artist.socials.website} target="_blank">
                  <Globe className="h-5 w-5" />
                </Link>
              </Button>
            )}
          </div>
        </div>
      </header>

      <main>
        <h2 className="font-headline mb-8 text-center text-4xl font-bold">Portfolio</h2>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {artworks.map((artwork) => (
            <ArtworkCard key={artwork.id} artwork={artwork} />
          ))}
        </div>
      </main>
    </div>
  );
}
