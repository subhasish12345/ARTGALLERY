
import type { Artist, Artwork, ArtworkStatus } from './types';

// Let's change the userIds to be emails for clarity
let artists: Artist[] = [
  {
    id: '1',
    userId: 'eleanor.vance@example.com',
    name: 'Eleanor Vance',
    bio: 'Eleanor Vance is a contemporary painter known for her ethereal landscapes that blur the line between reality and dream. Her work explores themes of memory, nature, and the passage of time, using a unique blend of oil and cold wax on canvas.',
    imageUrl: 'https://picsum.photos/seed/artist1/400/400',
    imageHint: "artist portrait",
    socials: {
      twitter: 'https://twitter.com/eleanorvance',
      instagram: 'https://instagram.com/eleanorvanceart',
      website: 'https://eleanorvance.com',
    },
    verified: true,
    kycStatus: 'approved',
    location: 'Paris, France',
    rating: 4.9,
  },
  {
    id: '2',
    userId: 'marcus.thorne@example.com',
    name: 'Marcus Thorne',
    bio: 'Marcus Thorne is a sculptor who works primarily with reclaimed metal and found objects. His powerful, large-scale installations are a commentary on industrialization and its impact on the environment, transforming discarded materials into objects of profound beauty and meaning.',
    imageUrl: 'https://picsum.photos/seed/artist2/400/400',
    imageHint: "artist portrait",
    socials: {
      instagram: 'https://instagram.com/marcusthornesculpts',
    },
    verified: true,
    kycStatus: 'approved',
    location: 'Berlin, Germany',
    rating: 4.8,
  },
  {
    id: '3',
    userId: 'clara.chen@example.com',
    name: 'Clara Chen',
    bio: 'Clara Chen is a digital artist and photographer whose work delves into the complexities of identity in the digital age. Through surreal portraits and manipulated photography, she creates visually stunning narratives that question our perception of self and reality.',
    imageUrl: 'https://picsum.photos/seed/artist3/400/400',
    imageHint: "artist portrait",
    socials: {
      website: 'https://clarachen.art',
    },
    verified: false,
    kycStatus: 'pending',
    location: 'Tokyo, Japan',
    rating: 4.7,
  },
   {
    id: '4',
    userId: 'new.user@example.com',
    name: 'Alex Doe',
    bio: 'A new and upcoming artist exploring digital mediums.',
    imageUrl: 'https://picsum.photos/seed/artist4/400/400',
    imageHint: "artist portrait",
    socials: {},
    verified: false,
    kycStatus: 'rejected',
    location: 'New York, USA',
    rating: 0,
  },
  {
    id: '5',
    userId: 'sadmisn@gmail.com', // Admin user also an artist
    name: 'Admin Artist',
    bio: 'An administrator who is also a talented artist.',
    imageUrl: 'https://picsum.photos/seed/artist5/400/400',
    imageHint: "artist portrait",
    socials: {},
    verified: true,
    kycStatus: 'approved',
    location: 'San Francisco, USA',
    rating: 5.0,
  }
];

let artworks: Artwork[] = [
  // Existing approved artworks
  {
    id: '1',
    sellerId: '1',
    artistName: 'Eleanor Vance',
    title: 'Whispers of the Forest',
    description: 'A captivating piece that captures the serene and mystical atmosphere of a forest at dawn.',
    images: [{ url: 'https://picsum.photos/seed/art1/600/800', hint: 'ethereal landscape' }],
    medium: 'Oil on Canvas',
    style: 'Abstract',
    dimensions: '36x48in',
    year: 2023,
    price: 4500,
    currency: 'USD',
    status: 'active',
    inventoryCount: 1,
    tags: ['nature', 'landscape', 'serene'],
    createdAt: '2023-01-15T14:30:00Z',
  },
  {
    id: '2',
    sellerId: '2',
    artistName: 'Marcus Thorne',
    title: 'Industrial Heart',
    description: 'A massive heart-shaped sculpture forged from industrial steel, representing the resilience of nature.',
    images: [{ url: 'https://picsum.photos/seed/art2/600/600', hint: 'metal sculpture' }],
    medium: 'Reclaimed Steel',
    style: 'Sculpture',
    dimensions: '72x72x24in',
    year: 2022,
    price: 12000,
    currency: 'USD',
    status: 'active',
    inventoryCount: 1,
    tags: ['industrial', 'sculpture', 'metalwork'],
    createdAt: '2022-11-20T11:00:00Z',
  },
    {
    id: '3',
    sellerId: '3',
    artistName: 'Clara Chen',
    title: 'Digital Echo',
    description: 'A hauntingly beautiful portrait that explores the fragmentation of identity in the online world.',
    images: [{ url: 'https://picsum.photos/seed/art3/600/900', hint: 'surreal portrait' }],
    medium: 'Digital Photography',
    style: 'Surrealism',
    dimensions: '24x36in',
    year: 2024,
    price: 2800,
    currency: 'USD',
    status: 'active',
    inventoryCount: 1,
    tags: ['portrait', 'digital', 'identity'],
    createdAt: '2024-02-10T18:00:00Z',
  },
  {
    id: '4',
    sellerId: '1',
    artistName: 'Eleanor Vance',
    title: 'Coastal Reverie',
    description: 'An impressionistic view of a coastline shrouded in mist, evoking a sense of peace and nostalgia.',
    images: [{ url: 'https://picsum.photos/seed/art4/800/600', hint: 'coastal painting' }],
    medium: 'Oil and Cold Wax',
    style: 'Impressionism',
    dimensions: '30x40in',
    year: 2022,
    price: 5200,
    currency: 'USD',
    status: 'active',
    inventoryCount: 1,
    tags: ['coastline', 'impressionism', 'mist'],
    createdAt: '2022-08-05T09:20:00Z',
  },
  {
    id: '5',
    sellerId: '3',
    artistName: 'Clara Chen',
    title: 'Fading Signal',
    description: 'A surreal composition that uses glitch art aesthetics to comment on the decay of digital information.',
    images: [{ url: 'https://picsum.photos/seed/art5/600/750', hint: 'glitch art' }],
    medium: 'Giclée Print',
    style: 'Surrealism',
    dimensions: '20x25in',
    year: 2023,
    price: 1900,
    currency: 'USD',
    status: 'active',
    inventoryCount: 1,
    tags: ['glitch', 'digital', 'surreal'],
    createdAt: '2023-05-12T21:45:00Z',
  },
  {
    id: '6',
    sellerId: '2',
    artistName: 'Marcus Thorne',
    title: 'Urban Phoenix',
    description: 'A dynamic sculpture of a phoenix rising, crafted from salvaged bronze pipes and gears.',
    images: [{ url: 'https://picsum.photos/seed/art6/700/700', hint: 'abstract sculpture' }],
    medium: 'Welded Bronze',
    style: 'Sculpture',
    dimensions: '48x48x12in',
    year: 2021,
    price: 18500,
    currency: 'USD',
    status: 'active',
    inventoryCount: 1,
    tags: ['sculpture', 'urban', 'phoenix'],
    createdAt: '2021-09-30T13:10:00Z',
  },
  {
    id: '7',
    sellerId: '1',
    artistName: 'Eleanor Vance',
    title: 'Crimson Tide',
    description: 'A powerful abstract seascape dominated by deep reds and blacks, capturing the raw energy of the ocean.',
    images: [{ url: 'https://picsum.photos/seed/art7/900/600', hint: 'abstract seascape' }],
    medium: 'Acrylic on Canvas',
    style: 'Abstract',
    dimensions: '40x60in',
    year: 2024,
    price: 6100,
    currency: 'USD',
    status: 'active',
    inventoryCount: 1,
    tags: ['abstract', 'seascape', 'ocean'],
    createdAt: '2024-03-22T16:05:00Z',
  },
  {
    id: '8',
    sellerId: '2',
    artistName: 'Marcus Thorne',
    title: 'The Sentinel',
    description: 'A towering figure made of cast iron and weathered wood, standing as a silent guardian.',
    images: [{ url: 'https://picsum.photos/seed/art8/600/1000', hint: 'tall sculpture' }],
    medium: 'Cast Iron and Wood',
    style: 'Sculpture',
    dimensions: '24x96x24in',
    year: 2020,
    price: 25000,
    currency: 'USD',
    status: 'active',
    inventoryCount: 1,
    tags: ['sculpture', 'guardian', 'figurative'],
    createdAt: '2020-07-18T10:00:00Z',
  },
  {
    id: '9',
    sellerId: '3',
    artistName: 'Clara Chen',
    title: 'City of Glass',
    description: 'A futuristic cityscape captured through a pane of rain-streaked glass, blending the real and the reflected.',
    images: [{ url: 'https://picsum.photos/seed/art9/700/800', hint: 'cityscape photography' }],
    medium: 'Digital Photography',
    style: 'Futurism',
    dimensions: '28x35in',
    year: 2023,
    price: 3200,
    currency: 'USD',
    status: 'active',
    inventoryCount: 1,
    tags: ['cityscape', 'futurism', 'reflection'],
    createdAt: '2023-10-01T19:55:00Z',
  },
  {
    id: '10',
    sellerId: '1',
    artistName: 'Eleanor Vance',
    title: 'Forgotten Melody',
    description: 'An abstract piece that visualizes the fading notes of a half-remembered song using layered textures and colors.',
    images: [{ url: 'https://picsum.photos/seed/art10/800/800', hint: 'abstract music' }],
    medium: 'Mixed Media',
    style: 'Abstract',
    dimensions: '30x30in',
    year: 2021,
    price: 4800,
    currency: 'USD',
    status: 'active',
    inventoryCount: 1,
    tags: ['abstract', 'music', 'texture'],
    createdAt: '2021-04-11T12:00:00Z',
  },
  {
    id: '11',
    sellerId: '5', // Admin's artwork
    artistName: 'Admin Artist',
    title: 'Server Bloom',
    description: 'An abstract representation of data flowing through servers.',
    images: [{ url: 'https://picsum.photos/seed/art11/600/600', hint: 'abstract data' }],
    medium: 'Digital Art',
    style: 'Abstract',
    dimensions: '1920x1080px',
    year: 2024,
    price: 1337,
    currency: 'USD',
    status: 'active',
    inventoryCount: 1,
    tags: ['abstract', 'data', 'tech'],
    createdAt: '2024-05-01T10:00:00Z',
  },
];

let pendingArtworks: Artwork[] = [
    {
    id: 'p1',
    sellerId: '3',
    artistName: 'Clara Chen',
    title: 'Neon Bloom',
    description: 'A vibrant digital painting of a flower blooming in a dystopian, neon-lit city.',
    images: [{ url: 'https://picsum.photos/seed/art12/750/750', hint: 'neon flower' }],
    medium: 'Digital Art',
    style: 'Cyberpunk',
    dimensions: '30x30in',
    year: 2024,
    price: 2100,
    currency: 'USD',
    status: 'pending',
    inventoryCount: 1,
    tags: ['cyberpunk', 'neon', 'flower'],
    createdAt: '2024-05-20T10:00:00Z',
  },
  {
    id: 'p2',
    sellerId: '2',
    artistName: 'Marcus Thorne',
    title: 'Kinetic Dream',
    description: 'A complex, moving sculpture of interlocking gears that represents the passage of time.',
    images: [{ url: 'https://picsum.photos/seed/art13/650/850', hint: 'kinetic sculpture' }],
    medium: 'Copper and Brass',
    style: 'Kinetic Sculpture',
    dimensions: '20x40x20in',
    year: 2023,
    price: 22000,
    currency: 'USD',
    status: 'pending',
    inventoryCount: 1,
    tags: ['kinetic', 'sculpture', 'time'],
    createdAt: '2024-05-21T14:30:00Z',
  },
];

// Simulate API calls
export const getArtworks = async (status?: ArtworkStatus): Promise<Artwork[]> => {
  const allArtworks = [...artworks, ...pendingArtworks];
  if (!status) {
    return new Promise(resolve => setTimeout(() => resolve(allArtworks), 50));
  }
  return new Promise(resolve => setTimeout(() => resolve(allArtworks.filter(art => art.status === status)), 50));
};

export const getPendingArtworks = async (): Promise<Artwork[]> => {
  // Return a copy to prevent direct modification of the original array from client-side logic.
  return new Promise(resolve => setTimeout(() => resolve(pendingArtworks), 50));
};

export const getArtworkById = async (id: string): Promise<Artwork | undefined> => {
    const allArtworks = [...artworks, ...pendingArtworks];
  return new Promise(resolve => setTimeout(() => resolve(allArtworks.find(art => art.id === id)), 50));
};

export const getArtists = async (): Promise<Artist[]> => {
  return new Promise(resolve => setTimeout(() => resolve(artists), 50));
};

export const getArtistById = async (id: string): Promise<Artist | undefined> => {
  return new Promise(resolve => setTimeout(() => resolve(artists.find(artist => artist.id === id)), 50));
};

export const getArtworksByArtist = async (artistId: string): Promise<Artwork[]> => {
    const activeArtworks = artworks.filter(art => art.status === 'active');
    return new Promise(resolve => setTimeout(() => resolve(activeArtworks.filter(art => art.sellerId === artistId)), 50));
};

export const getAllArtworksBySellerId = async (sellerId: string): Promise<Artwork[]> => {
    const allArtworks = [...artworks, ...pendingArtworks];
    return new Promise(resolve => setTimeout(() => resolve(allArtworks.filter(art => art.sellerId === sellerId)), 50));
};

// This function now adds to the pending list
export const submitArtwork = async (artworkData: Omit<Artwork, 'id' | 'createdAt' | 'status'>): Promise<Artwork> => {
  return new Promise(resolve => {
    setTimeout(() => {
      const newArtwork: Artwork = {
        ...artworkData,
        id: `p${Date.now()}`,
        createdAt: new Date().toISOString(),
        status: 'pending'
      };
      pendingArtworks = [newArtwork, ...pendingArtworks];
      console.log("New artwork submitted for review: ", newArtwork);
      console.log("Current pending artworks: ", pendingArtworks);
      resolve(newArtwork);
    }, 50);
  });
};

export const approveArtwork = async (id: string): Promise<void> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const artworkIndex = pendingArtworks.findIndex(art => art.id === id);
            if (artworkIndex > -1) {
                const [artworkToApprove] = pendingArtworks.splice(artworkIndex, 1);
                artworkToApprove.status = 'active';
                artworks.unshift(artworkToApprove);
                resolve();
            } else {
                reject(new Error("Artwork not found in pending list."));
            }
        }, 50);
    });
};

export const rejectArtwork = async (id: string): Promise<void> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const artworkIndex = pendingArtworks.findIndex(art => art.id === id);
             if (artworkIndex > -1) {
                const artworkToReject = pendingArtworks[artworkIndex];
                artworkToReject.status = 'rejected';
                // Instead of removing, we mark as rejected and move to main artworks list
                artworks.unshift(pendingArtworks.splice(artworkIndex, 1)[0]);
                resolve();
            } else {
                reject(new Error("Artwork not found in pending list."));
            }
        }, 50);
    });
};
