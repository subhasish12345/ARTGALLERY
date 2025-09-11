
import { notFound } from 'next/navigation';
import { getArtworkById, getArtistById } from '@/lib/data';
import { ArtworkDetailClient } from './_components/artwork-detail-client';

export default async function ArtworkPage({ params }: { params: { id: string } }) {
  const artwork = await getArtworkById(params.id);
  
  if (!artwork) {
    notFound();
  }

  const artist = await getArtistById(artwork.sellerId);

  return <ArtworkDetailClient artwork={artwork} artist={artist || null} />;
}
