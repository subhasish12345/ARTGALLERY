
export type ArtworkStatus = 'pending' | 'active' | 'sold' | 'rejected';

export interface Artwork {
  id: string;
  sellerId: string;
  title: string;
  description: string;
  images: { url: string; hint: string }[];
  medium: string;
  style: string;
  dimensions: string;
  year: number;
  price: number;
  currency: 'USD' | 'INR' | 'EUR' | 'GBP';
  status: ArtworkStatus;
  inventoryCount: number;
  tags: string[];
  createdAt: string;
  artistName: string; // From SellerProfile
}

export interface Artist {
  id: string; // This is the sellerId
  userId: string;
  name: string; // displayName
  bio: string;
  imageUrl: string;
  imageHint: string;
  socials: {
    twitter?: string;
    instagram?: string;
    website?: string;
  };
  verified: boolean;
  kycStatus: 'pending' | 'approved' | 'rejected';
  location: string;
  rating: number;
}
