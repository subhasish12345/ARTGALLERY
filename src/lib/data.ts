import { collection, getDocs, doc, getDoc, query, where, addDoc, updateDoc, writeBatch } from 'firebase/firestore';
import { db } from './firebase';
import type { Artist, Artwork, ArtworkStatus, Order } from './types';
import type { CartItem } from '@/hooks/use-cart';

// --- MOCK DATA ---

const artists: Artist[] = [
    {
        id: '1',
        userId: 'artist1@example.com',
        name: 'Isabella Rossi',
        bio: 'An Italian painter known for her vibrant and emotional landscapes. Her work explores the relationship between nature and memory.',
        imageUrl: 'https://picsum.photos/seed/artist1/512/512',
        imageHint: 'woman portrait',
        socials: {
            twitter: 'https://twitter.com/isabellarossi',
            instagram: 'https://instagram.com/isabellarossi',
            website: 'https://isabellarossi.com'
        },
        verified: true,
        kycStatus: 'approved',
        location: 'Florence, Italy',
        rating: 4.9
    },
    {
        id: '2',
        userId: 'artist2@example.com',
        name: 'Kenji Tanaka',
        bio: 'A Japanese sculptor who works with wood and metal to create minimalist forms. His art is deeply influenced by Zen philosophy.',
        imageUrl: 'https://picsum.photos/seed/artist2/512/512',
        imageHint: 'man portrait',
        socials: {
            instagram: 'https://instagram.com/kenjitanaka',
        },
        verified: true,
        kycStatus: 'approved',
        location: 'Kyoto, Japan',
        rating: 4.8
    },
    {
        id: '3',
        userId: 'artist3@example.com',
        name: 'Chloe Dubois',
        bio: 'A French photographer capturing the candid moments of urban life. Her black and white photography tells compelling stories.',
        imageUrl: 'https://picsum.photos/seed/artist3/512/512',
        imageHint: 'woman face',
        socials: {
            website: 'https://chloedubois.com'
        },
        verified: false,
        kycStatus: 'pending',
        location: 'Paris, France',
        rating: 4.7
    },
    {
        id: '4',
        userId: 'Aarav Sharma',
        name: 'Aarav Sharma',
        bio: 'An Indian street artist whose murals are a commentary on social issues. He uses a blend of traditional motifs and modern graffiti.',
        imageUrl: 'https://picsum.photos/seed/artist4/512/512',
        imageHint: 'man face',
        socials: {},
        verified: true,
        kycStatus: 'approved',
        location: 'Mumbai, India',
        rating: 4.8
    },
    {
        id: '5',
        userId: 'sadmisn@gmail.com',
        name: 'Admin Artist',
        bio: 'The administrative account for ArtVista, also a talented digital artist exploring the frontiers of generative art.',
        imageUrl: 'https://picsum.photos/seed/artist5/512/512',
        imageHint: 'abstract person',
        socials: {},
        verified: true,
        kycStatus: 'approved',
        location: 'Digital Realm',
        rating: 5.0
    }
];

const initialArtworks: Artwork[] = [
    {
        id: '1',
        sellerId: '1',
        title: 'Tuscan Sunset',
        description: 'A breathtaking oil painting capturing the warm hues of a sunset over the Tuscan hills.',
        images: [{ url: 'https://picsum.photos/seed/art1/600/800', hint: 'landscape painting' }],
        medium: 'Oil on Canvas',
        style: 'Impressionism',
        dimensions: '36x24in',
        year: 2022,
        price: 2500,
        currency: 'USD',
        status: 'active',
        inventoryCount: 1,
        tags: ['landscape', 'sunset', 'impressionism', 'italy'],
        createdAt: '2023-10-26T10:00:00Z',
        artistName: 'Isabella Rossi'
    },
    {
        id: '2',
        sellerId: '2',
        title: 'Komorebi',
        description: 'A delicate wood sculpture representing the Japanese concept of "sunlight filtering through trees".',
        images: [{ url: 'https://picsum.photos/seed/art2/600/800', hint: 'wood sculpture' }],
        medium: 'Sculpture',
        style: 'Minimalism',
        dimensions: '12x12x30in',
        year: 2021,
        price: 4800,
        currency: 'USD',
        status: 'active',
        inventoryCount: 1,
        tags: ['sculpture', 'wood', 'minimalist', 'zen'],
        createdAt: '2023-10-25T11:00:00Z',
        artistName: 'Kenji Tanaka'
    },
    {
        id: '3',
        sellerId: '1',
        title: 'Venetian Canal',
        description: 'A vibrant watercolor piece depicting the quiet beauty of a lesser-known Venetian canal.',
        images: [{ url: 'https://picsum.photos/seed/art3/600/800', hint: 'canal painting' }],
        medium: 'Watercolor',
        style: 'Realism',
        dimensions: '18x12in',
        year: 2023,
        price: 1200,
        currency: 'USD',
        status: 'active',
        inventoryCount: 1,
        tags: ['venice', 'watercolor', 'realism', 'cityscape'],
        createdAt: '2023-10-24T12:00:00Z',
        artistName: 'Isabella Rossi'
    },
    {
        id: '4',
        sellerId: '3',
        title: 'The Commuter',
        description: 'A stark black and white photograph of a lone figure on a moving subway train in Paris.',
        images: [{ url: 'https://picsum.photos/seed/art4/600/800', hint: 'black white photo' }],
        medium: 'Photography',
        style: 'Surrealism',
        dimensions: '20x30in',
        year: 2020,
        price: 850,
        currency: 'USD',
        status: 'active',
        inventoryCount: 1,
        tags: ['photography', 'bnw', 'paris', 'urban'],
        createdAt: '2023-10-23T13:00:00Z',
        artistName: 'Chloe Dubois'
    },
    {
        id: '5',
        sellerId: '4',
        title: 'Colors of Dharavi',
        description: 'A dynamic graffiti piece capturing the resilience and spirit of the people of Dharavi, Mumbai.',
        images: [{ url: 'https://picsum.photos/seed/art5/800/600', hint: 'street art' }],
        medium: 'Mixed Media',
        style: 'Pop Art',
        dimensions: '48x72in',
        year: 2023,
        price: 3200,
        currency: 'INR',
        status: 'active',
        inventoryCount: 1,
        tags: ['street art', 'graffiti', 'mumbai', 'social'],
        createdAt: '2023-10-22T14:00:00Z',
        artistName: 'Aarav Sharma'
    },
    {
        id: '6',
        sellerId: '2',
        title: 'Silent Form',
        description: 'A polished metal sculpture that plays with light and shadow, evoking a sense of calm and introspection.',
        images: [{ url: 'https://picsum.photos/seed/art6/600/800', hint: 'metal sculpture' }],
        medium: 'Sculpture',
        style: 'Abstract',
        dimensions: '20x20x20in',
        year: 2022,
        price: 6500,
        currency: 'USD',
        status: 'sold',
        inventoryCount: 0,
        tags: ['sculpture', 'metal', 'abstract', 'modern'],
        createdAt: '2023-10-21T15:00:00Z',
        artistName: 'Kenji Tanaka'
    },
    {
        id: '7',
        sellerId: '5',
        title: 'Digital Dreamscape',
        description: 'A generative piece of art created with algorithms, exploring the themes of memory and technology.',
        images: [{ url: 'https://picsum.photos/seed/art7/800/600', hint: 'digital abstract' }],
        medium: 'Digital Art',
        style: 'Futurism',
        dimensions: 'N/A',
        year: 2023,
        price: 1500,
        currency: 'EUR',
        status: 'active',
        inventoryCount: 1,
        tags: ['digital', 'generative', 'abstract', 'futurism'],
        createdAt: '2023-10-20T16:00:00Z',
        artistName: 'Admin Artist'
    },
      {
        id: 'p1',
        sellerId: '3',
        artistName: 'Chloe Dubois',
        title: 'Midnight Diner',
        description: 'A candid shot of a late-night diner in a deserted street, capturing a moment of solitude.',
        images: [{url: 'https://picsum.photos/seed/pending1/800/600', hint: 'diner photo'}],
        price: 450,
        medium: 'Photography',
        style: 'Realism',
        dimensions: '16x20in',
        year: 2023,
        currency: 'USD',
        status: 'pending',
        inventoryCount: 1,
        tags: ['photography', 'urban', 'night'],
        createdAt: new Date().toISOString(),
      },
      {
        id: 'p2',
        sellerId: '4',
        artistName: 'Aarav Sharma',
        title: 'The Weaver',
        description: 'A sketch capturing the focused expression of a traditional weaver at his loom.',
        images: [{url: 'https://picsum.photos/seed/pending2/600/800', hint: 'man sketch'}],
        price: 9500,
        medium: 'Sketch',
        style: 'Realism',
        dimensions: '11x14in',
        year: 2023,
        currency: 'INR',
        status: 'pending',
        inventoryCount: 1,
        tags: ['sketch', 'portrait', 'traditional'],
        createdAt: new Date().toISOString(),
      },
];

// --- PERSISTENT MOCK DATA STORE ---

// Use a global variable to store the mock database to persist across hot reloads in dev.
// This is a common pattern for in-memory databases in a Node.js development environment.
const globalWithDb = global as typeof global & {
  _mockDb: { allArtworks: Artwork[] };
};

if (!globalWithDb._mockDb) {
    globalWithDb._mockDb = {
        // Deep copy the initial data to avoid modifying the original constant
        allArtworks: JSON.parse(JSON.stringify(initialArtworks)) 
    };
}

const dbInstance = globalWithDb._mockDb;

// --- API FUNCTIONS ---

// Prefer Firestore if it has data; otherwise use in-memory demo store
const mapDocs = (docs: any[]): Artwork[] => docs.map((d: any) => ({ id: d.id, ...(d.data() as any) })) as Artwork[];

const fallbackToMock = (e: any): null => {
    // console.log("Firestore query failed, falling back to mock data.", e?.code || e?.message);
    return null;
}

export const getArtworks = async (status?: ArtworkStatus): Promise<Artwork[]> => {
  await new Promise((r) => setTimeout(r, 50));
  try {
    const col = collection(db, 'artworks');
    let snap;
    if (status) {
      snap = await getDocs(query(col, where('status', '==', status)) as any);
    } else {
      snap = await getDocs(query(col, where('status', 'in', ['active', 'sold'])) as any);
    }
    const rows = mapDocs(snap.docs);
    if (rows.length > 0) return rows;
  } catch (e) {
    fallbackToMock(e);
  }
  // Fallback if firestore fails or has no data
  if (status) return dbInstance.allArtworks.filter((a) => a.status === status);
  return dbInstance.allArtworks.filter((a) => a.status === 'active' || a.status === 'sold');
};

export const getPendingArtworks = async (): Promise<Artwork[]> => {
  await new Promise((r) => setTimeout(r, 50));
  try {
    const col = collection(db, 'artworks');
    const snap = await getDocs(query(col, where('status', '==', 'pending')) as any);
    const rows = mapDocs(snap.docs);
    if (rows.length > 0) return rows;
  } catch (e) {
    fallbackToMock(e);
  }
  return dbInstance.allArtworks.filter((art) => art.status === 'pending');
};

export const getArtworkById = async (id: string): Promise<Artwork | undefined> => {
  await new Promise((r) => setTimeout(r, 50));
  try {
    const ref = doc(db, 'artworks', id);
    const ds = await getDoc(ref);
    if (ds.exists()) return { id: ds.id, ...(ds.data() as any) } as Artwork;
  } catch (e) {
    fallbackToMock(e);
  }
  return dbInstance.allArtworks.find((art) => art.id === id);
};

export const getArtists = async (): Promise<Artist[]> => {
    await new Promise(resolve => setTimeout(resolve, 100));
    return artists;
};

export const getArtistById = async (id: string): Promise<Artist | undefined> => {
  await new Promise(resolve => setTimeout(resolve, 100));
  return artists.find(artist => artist.id === id);
};

export const getArtistByUserId = async (userId: string): Promise<Artist | undefined> => {
    await new Promise(resolve => setTimeout(resolve, 100));
    return artists.find(artist => artist.userId === userId);
}

export const getArtworksByArtist = async (artistId: string): Promise<Artwork[]> => {
    await new Promise(resolve => setTimeout(resolve, 100));
    try {
        const col = collection(db, 'artworks');
        const snap = await getDocs(query(col, where('sellerId', '==', artistId), where('status', '==', 'active')) as any);
        const rows = mapDocs(snap.docs);
        if (rows.length > 0) return rows;
    } catch (e) {
        fallbackToMock(e);
    }
    return dbInstance.allArtworks.filter(art => art.sellerId === artistId && art.status === 'active');
};

export const getAllArtworksBySellerId = async (sellerId: string): Promise<Artwork[]> => {
    await new Promise(resolve => setTimeout(resolve, 100));
    try {
        const col = collection(db, 'artworks');
        const snap = await getDocs(query(col, where('sellerId', '==', sellerId)) as any);
        const rows = mapDocs(snap.docs);
        if (rows.length > 0) return rows;
    } catch (e) {
        fallbackToMock(e);
    }
    return dbInstance.allArtworks.filter(art => art.sellerId === sellerId);
};

export const submitArtwork = async (artworkData: Omit<Artwork, 'id' | 'createdAt' | 'status'>): Promise<Artwork> => {
  await new Promise((r) => setTimeout(r, 100));
  try {
    const payload: Omit<Artwork, 'id'> = {
      ...artworkData,
      createdAt: new Date().toISOString(),
      status: 'pending',
    } as any;
    const docRef = await addDoc(collection(db, 'artworks'), payload as any);
    const saved: Artwork = { id: docRef.id, ...payload } as Artwork;
    console.log('New artwork submitted for review (Firestore):', saved);
    return saved;
  } catch (e) {
    fallbackToMock(e);
    const newArtwork: Artwork = {
      ...artworkData,
      id: `new-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'pending',
    };
    dbInstance.allArtworks.push(newArtwork);
    console.log('New artwork submitted for review (mock):', newArtwork);
    return newArtwork;
  }
};

export const approveArtwork = async (id: string): Promise<void> => {
  await new Promise((r) => setTimeout(r, 100));
  try {
    await updateDoc(doc(db, 'artworks', id), { status: 'active' });
    console.log('Artwork approved (Firestore):', id);
  } catch (e) {
    fallbackToMock(e);
    const artwork = dbInstance.allArtworks.find((art) => art.id === id);
    if (artwork) {
      artwork.status = 'active';
      console.log('Artwork approved (mock):', artwork);
    } else {
      console.error(`Artwork with id ${id} not found for approval.`);
    }
  }
};

export const rejectArtwork = async (id: string): Promise<void> => {
  await new Promise((r) => setTimeout(r, 100));
  try {
    await updateDoc(doc(db, 'artworks', id), { status: 'rejected' });
    console.log('Artwork rejected (Firestore):', id);
  } catch (e) {
    fallbackToMock(e);
    const artwork = dbInstance.allArtworks.find((art) => art.id === id);
    if (artwork) {
      artwork.status = 'rejected';
      console.log('Artwork rejected (mock):', artwork);
    } else {
      console.error(`Artwork with id ${id} not found for rejection.`);
    }
  }
};

export const createOrder = async (userId: string, items: CartItem[], total: number): Promise<Order> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const orderId = `ORDER-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    const trackingId = `TRACK-${Math.random().toString(36).substr(2, 12).toUpperCase()}`;
    
    const newOrder: Order = {
        id: `order-${Date.now()}`,
        orderId,
        trackingId,
        userId,
        items: items.map(item => ({
            artworkId: item.id,
            title: item.title,
            price: item.price,
            imageUrl: item.images[0].url,
        })),
        totalAmount: total,
        paymentStatus: 'success',
        deliveryStatus: 'placed',
        orderDate: new Date().toISOString(),
    };

    // Simulate updating artwork status
    try {
        const batch = writeBatch(db);
        items.forEach(item => {
            const artRef = doc(db, "artworks", item.id);
            batch.update(artRef, { status: "sold", inventoryCount: 0 });
        });
        await batch.commit();
        console.log("Artwork statuses updated in Firestore for order.");
    } catch(e) {
        fallbackToMock(e);
        items.forEach(item => {
            const artwork = dbInstance.allArtworks.find(a => a.id === item.id);
            if (artwork) {
                artwork.status = 'sold';
                artwork.inventoryCount = 0;
            }
        });
        console.log("Artwork statuses updated in mock data for order.");
    }

    // In a real app, you would save the order to the database here.
    console.log("New order created:", newOrder);
    return newOrder;
}
