
import { getArtworks } from '@/lib/data';
import type { Artwork } from '@/lib/types';
import { ArtworkCard } from '@/components/artwork-card';
import { FilterSidebar } from '@/components/filter-sidebar';

export default async function GalleryPage() {
  // Only fetch 'active' artworks for the public gallery
  const artworks: Artwork[] = await getArtworks('active');

  return (
    <div className="container mx-auto px-4 py-12 wavy-bg">
      <header className="mb-12 text-center">
        <h1 className="font-headline text-5xl font-bold">Gallery</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Explore our curated collection of fine art.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
        <aside className="lg:col-span-1">
          <FilterSidebar />
        </aside>
        <main className="lg:col-span-3">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3">
            {artworks.map((artwork) => (
              <ArtworkCard key={artwork.id} artwork={artwork} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
