import type { Artist, Artwork } from './types';

let artists: Artist[] = [
  {
    id: '1',
    name: 'Eleanor Vance',
    bio: 'Eleanor Vance is a contemporary painter known for her ethereal landscapes that blur the line between reality and dream. Her work explores themes of memory, nature, and the passage of time, using a unique blend of oil and cold wax on canvas.',
    imageUrl: 'https://picsum.photos/seed/artist1/400/400',
    imageHint: "artist portrait",
    socials: {
      twitter: 'https://twitter.com/eleanorvance',
      instagram: 'https://instagram.com/eleanorvanceart',
      website: 'https://eleanorvance.com',
    },
  },
  {
    id: '2',
    name: 'Marcus Thorne',
    bio: 'Marcus Thorne is a sculptor who works primarily with reclaimed metal and found objects. His powerful, large-scale installations are a commentary on industrialization and its impact on the environment, transforming discarded materials into objects of profound beauty and meaning.',
    imageUrl: 'https://picsum.photos/seed/artist2/400/400',
    imageHint: "artist portrait",
    socials: {
      instagram: 'https://instagram.com/marcusthornesculpts',
    },
  },
  {
    id: '3',
    name: 'Clara Chen',
    bio: 'Clara Chen is a digital artist and photographer whose work delves into the complexities of identity in the digital age. Through surreal portraits and manipulated photography, she creates visually stunning narratives that question our perception of self and reality.',
    imageUrl: 'https://picsum.photos/seed/artist3/400/400',
    imageHint: "artist portrait",
    socials: {
      website: 'https://clarachen.art',
    },
  },
];

let artworks: Artwork[] = [
  {
    id: '1',
    title: 'Whispers of the Forest',
    artistId: '1',
    artistName: 'Eleanor Vance',
    imageUrl: 'https://picsum.photos/seed/art1/600/800',
    imageHint: 'ethereal landscape',
    year: 2023,
    medium: 'Oil on Canvas',
    style: 'Abstract',
    price: 4500,
    description: 'A captivating piece that captures the serene and mystical atmosphere of a forest at dawn.',
  },
  {
    id: '2',
    title: 'Industrial Heart',
    artistId: '2',
    artistName: 'Marcus Thorne',
    imageUrl: 'https://picsum.photos/seed/art2/600/600',
    imageHint: 'metal sculpture',
    year: 2022,
    medium: 'Reclaimed Steel',
    style: 'Sculpture',
    price: 12000,
    description: 'A massive heart-shaped sculpture forged from industrial steel, representing the resilience of nature.',
  },
  {
    id: '3',
    title: 'Digital Echo',
    artistId: '3',
    artistName: 'Clara Chen',
    imageUrl: 'https://picsum.photos/seed/art3/600/900',
    imageHint: 'surreal portrait',
    year: 2024,
    medium: 'Digital Photography',
    style: 'Surrealism',
    price: 2800,
    description: 'A hauntingly beautiful portrait that explores the fragmentation of identity in the online world.',
  },
  {
    id: '4',
    title: 'Coastal Reverie',
    artistId: '1',
    artistName: 'Eleanor Vance',
    imageUrl: 'https://picsum.photos/seed/art4/800/600',
    imageHint: 'coastal painting',
    year: 2022,
    medium: 'Oil and Cold Wax',
    style: 'Impressionism',
    price: 5200,
    description: 'An impressionistic view of a coastline shrouded in mist, evoking a sense of peace and nostalgia.',
  },
  {
    id: '5',
    title: 'Fading Signal',
    artistId: '3',
    artistName: 'Clara Chen',
    imageUrl: 'https://picsum.photos/seed/art5/600/750',
    imageHint: 'glitch art',
    year: 2023,
    medium: 'Giclée Print',
    style: 'Surrealism',
    price: 1900,
    description: 'A surreal composition that uses glitch art aesthetics to comment on the decay of digital information.',
  },
  {
    id: '6',
    title: 'Urban Phoenix',
    artistId: '2',
    artistName: 'Marcus Thorne',
    imageUrl: 'https://picsum.photos/seed/art6/700/700',
    imageHint: 'abstract sculpture',
    year: 2021,
    medium: 'Welded Bronze',
    style: 'Sculpture',
    price: 18500,
    description: 'A dynamic sculpture of a phoenix rising, crafted from salvaged bronze pipes and gears.',
  },
  {
    id: '7',
    title: 'Crimson Tide',
    artistId: '1',
    artistName: 'Eleanor Vance',
    imageUrl: 'https://picsum.photos/seed/art7/900/600',
    imageHint: 'abstract seascape',
    year: 2024,
    medium: 'Acrylic on Canvas',
    style: 'Abstract',
    price: 6100,
    description: 'A powerful abstract seascape dominated by deep reds and blacks, capturing the raw energy of the ocean.',
  },
  {
    id: '8',
    title: 'The Sentinel',
    artistId: '2',
    artistName: 'Marcus Thorne',
    imageUrl: 'https://picsum.photos/seed/art8/600/1000',
    imageHint: 'tall sculpture',
    year: 2020,
    medium: 'Cast Iron and Wood',
    style: 'Sculpture',
    price: 25000,
    description: 'A towering figure made of cast iron and weathered wood, standing as a silent guardian.',
  },
  {
    id: '9',
    title: 'City of Glass',
    artistId: '3',
    artistName: 'Clara Chen',
    imageUrl: 'https://picsum.photos/seed/art9/700/800',
    imageHint: 'cityscape photography',
    year: 2023,
    medium: 'Digital Photography',
    style: 'Futurism',
    price: 3200,
    description: 'A futuristic cityscape captured through a pane of rain-streaked glass, blending the real and the reflected.',
  },
  {
    id: '10',
    title: 'Forgotten Melody',
    artistId: '1',
    artistName: 'Eleanor Vance',
    imageUrl: 'https://picsum.photos/seed/art10/800/800',
    imageHint: 'abstract music',
    year: 2021,
    medium: 'Mixed Media',
    style: 'Abstract',
    price: 4800,
    description: 'An abstract piece that visualizes the fading notes of a half-remembered song using layered textures and colors.',
  },
  {
    id: '11',
    title: 'The Alchemist\'s Dream',
    artistId: '2',
    artistName: 'Marcus Thorne',
    imageUrl: 'https://picsum.photos/seed/art11/650/850',
    imageHint: 'kinetic sculpture',
    year: 2022,
    medium: 'Copper and Brass',
    style: 'Kinetic Sculpture',
    price: 22000,
    description: 'A complex, moving sculpture of interlocking gears and spheres that represents the search for knowledge.',
  },
  {
    id: '12',
    title: 'Neon Bloom',
    artistId: '3',
    artistName: 'Clara Chen',
    imageUrl: 'https://picsum.photos/seed/art12/750/750',
    imageHint: 'neon flower',
    year: 2024,
    medium: 'Digital Art',
    style: 'Cyberpunk',
    price: 2100,
    description: 'A vibrant digital painting of a flower blooming in a dystopian, neon-lit city.',
  },
  {
    id: '13',
    title: 'Moment of Solitude',
    artistId: '1',
    artistName: 'Eleanor Vance',
    imageUrl: 'https://picsum.photos/seed/art13/600/800',
    imageHint: 'serene painting',
    year: 2023,
    medium: 'Watercolor on Paper',
    style: 'Minimalism',
    price: 3000,
    description: 'A minimalist watercolor painting depicting a single figure looking out over a calm lake.',
  },
  {
    id: '14',
    title: 'Steel Leviathan',
    artistId: '2',
    artistName: 'Marcus Thorne',
    imageUrl: 'https://picsum.photos/seed/art14/900/700',
    imageHint: 'large sculpture',
    year: 2021,
    medium: 'Reclaimed I-Beams',
    style: 'Sculpture',
    price: 35000,
    description: 'An immense, whale-like form constructed from reclaimed construction I-beams, commenting on urban decay.',
  },
  {
    id: '15',
    title: 'Pixelated Memories',
    artistId: '3',
    artistName: 'Clara Chen',
    imageUrl: 'https://picsum.photos/seed/art15/800/600',
    imageHint: 'pixelated art',
    year: 2022,
    medium: 'Digital collage',
    style: 'Abstract',
    price: 1600,
    description: 'A collage of fragmented, pixelated images that explores how technology shapes our collective memory.',
  },
];

// Simulate API calls
export const getArtworks = async (): Promise<Artwork[]> => {
  return new Promise(resolve => setTimeout(() => resolve(artworks), 50));
};

export const getArtworkById = async (id: string): Promise<Artwork | undefined> => {
  return new Promise(resolve => setTimeout(() => resolve(artworks.find(art => art.id === id)), 50));
};

export const getArtists = async (): Promise<Artist[]> => {
  return new Promise(resolve => setTimeout(() => resolve(artists), 50));
};

export const getArtistById = async (id: string): Promise<Artist | undefined> => {
  return new Promise(resolve => setTimeout(() => resolve(artists.find(artist => artist.id === id)), 50));
};

export const getArtworksByArtist = async (artistId: string): Promise<Artwork[]> => {
    return new Promise(resolve => setTimeout(() => resolve(artworks.filter(art => art.artistId === artistId)), 50));
};

export const addArtwork = async (artwork: Artwork): Promise<Artwork> => {
  return new Promise(resolve => {
    setTimeout(() => {
      artworks = [artwork, ...artworks];
      resolve(artwork);
    }, 50);
  });
};
