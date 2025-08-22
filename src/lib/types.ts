export interface Artwork {
  id: string;
  title: string;
  artistId: string;
  artistName: string;
  imageUrl: string;
  year: number;
  medium: string;
  style: string;
  price: number;
  description: string;
  imageHint: string;
}

export interface Artist {
  id: string;
  name: string;
  bio: string;
  imageUrl: string;
  imageHint: string;
  socials: {
    twitter?: string;
    instagram?: string;
    website?: string;
  };
}
