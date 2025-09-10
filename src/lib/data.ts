
import { collection, getDocs, doc, getDoc, query, where, addDoc, updateDoc, writeBatch } from 'firebase/firestore';
import { db } from './firebase';
import type { Artist, Artwork, ArtworkStatus, Order } from './types';
import type { CartItem } from '@/hooks/use-cart';

// Define collection references
const artistsCollection = collection(db, 'artists');
const artworksCollection = collection(db, 'artworks');
const ordersCollection = collection(db, 'orders');

// Simulate API calls
export const getArtworks = async (status: ArtworkStatus = 'active'): Promise<Artwork[]> => {
    const q = query(artworksCollection, where("status", "==", status));
    const querySnapshot = await getDocs(q);
    const artworks = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Artwork));
    return artworks;
};

export const getPendingArtworks = async (): Promise<Artwork[]> => {
  const q = query(artworksCollection, where("status", "==", 'pending'));
  const querySnapshot = await getDocs(q);
  const artworks = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Artwork));
  return artworks;
};

export const getArtworkById = async (id: string): Promise<Artwork | undefined> => {
  const docRef = doc(db, "artworks", id);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as Artwork;
  } else {
    return undefined;
  }
};

export const getArtists = async (): Promise<Artist[]> => {
    const querySnapshot = await getDocs(artistsCollection);
    const artists = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Artist));
    return artists;
};

export const getArtistById = async (id: string): Promise<Artist | undefined> => {
  const docRef = doc(db, "artists", id);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as Artist;
  } else {
    return undefined;
  }
};

export const getArtistByUserId = async (userId: string): Promise<Artist | undefined> => {
    const q = query(artistsCollection, where("userId", "==", userId));
    const querySnapshot = await getDocs(q);
    if (!querySnapshot.empty) {
        const doc = querySnapshot.docs[0];
        return { id: doc.id, ...doc.data() } as Artist;
    }
    return undefined;
}

export const getArtworksByArtist = async (artistId: string): Promise<Artwork[]> => {
    const q = query(artworksCollection, where("sellerId", "==", artistId), where("status", "==", "active"));
    const querySnapshot = await getDocs(q);
    const artworks = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Artwork));
    return artworks;
};

export const getAllArtworksBySellerId = async (sellerId: string): Promise<Artwork[]> => {
    const q = query(artworksCollection, where("sellerId", "==", sellerId));
    const querySnapshot = await getDocs(q);
    const artworks = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Artwork));
    return artworks;
};

export const submitArtwork = async (artworkData: Omit<Artwork, 'id' | 'createdAt' | 'status'>): Promise<Artwork> => {
  const newArtworkRef = await addDoc(artworksCollection, {
    ...artworkData,
    createdAt: new Date().toISOString(),
    status: 'pending'
  });

  return {
    ...artworkData,
    id: newArtworkRef.id,
    createdAt: new Date().toISOString(),
    status: 'pending'
  };
};

export const approveArtwork = async (id: string): Promise<void> => {
    const artworkRef = doc(db, "artworks", id);
    await updateDoc(artworkRef, { status: 'active' });
};

export const rejectArtwork = async (id: string): Promise<void> => {
    const artworkRef = doc(db, "artworks", id);
    await updateDoc(artworkRef, { status: 'rejected' });
};

export const createOrder = async (userId: string, items: CartItem[], total: number): Promise<Order> => {
    const orderId = `ORDER-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    const trackingId = `TRACK-${Math.random().toString(36).substr(2, 12).toUpperCase()}`;
    
    const newOrder: Omit<Order, 'id'> = {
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

    const orderRef = await addDoc(ordersCollection, newOrder);

    // After creating the order, update the status of the artworks to 'sold'
    const batch = writeBatch(db);
    items.forEach(item => {
        const artworkRef = doc(db, "artworks", item.id);
        batch.update(artworkRef, { status: 'sold', inventoryCount: 0 });
    });
    await batch.commit();

    return { ...newOrder, id: orderRef.id };
}
