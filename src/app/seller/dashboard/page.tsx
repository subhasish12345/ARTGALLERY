
"use client";

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { getAllArtworksBySellerId, getArtistById } from '@/lib/data';
import type { Artwork, Artist } from '@/lib/types';
import { AdminGuard } from '@/components/admin-guard'; // Using AdminGuard for now to protect the route
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Loader2 } from 'lucide-react';
import { ArtworkTable } from './_components/artwork-table';

export default function SellerDashboardPage() {
    const { user, loading: authLoading } = useAuth();
    const [artist, setArtist] = useState<Artist | null>(null);
    const [artworks, setArtworks] = useState<Artwork[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            if (user) {
                setLoading(true);
                // For now, we find the artist profile based on the logged-in user's email.
                // In a real app, you'd likely have a more direct mapping.
                // We are fetching all artists and finding the one that matches the email.
                const artists = await getArtistById('5'); // Placeholder for current user
                setArtist(artists || null);

                if (artists) {
                    const sellerArtworks = await getAllArtworksBySellerId(artists.id);
                    setArtworks(sellerArtworks);
                }
                setLoading(false);
            }
        };

        if (!authLoading) {
            fetchData();
        }
    }, [user, authLoading]);

    if (authLoading || loading) {
        return (
            <div className="flex h-[80vh] items-center justify-center">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
            </div>
        );
    }
    
    if (!artist) {
        return (
             <div className="container mx-auto px-4 py-12 text-center">
                <h1 className="font-headline text-3xl">Seller Profile Not Found</h1>
                <p className="mt-4 text-muted-foreground">We couldn't find a seller profile associated with your account.</p>
             </div>
        )
    }

    return (
        <AdminGuard>
            <div className="container mx-auto px-4 py-12">
                <header className="mb-12 flex items-center gap-6">
                     <Avatar className="h-24 w-24 border-2 border-primary">
                        <AvatarImage src={artist.imageUrl} alt={artist.name} data-ai-hint={artist.imageHint} />
                        <AvatarFallback>{artist.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <h1 className="font-headline text-4xl font-bold">{artist.name}</h1>
                        <p className="text-lg text-muted-foreground">Welcome to your dashboard</p>
                    </div>
                </header>

                <main>
                    <Tabs defaultValue="artworks">
                        <TabsList>
                            <TabsTrigger value="artworks">Your Artworks</TabsTrigger>
                            <TabsTrigger value="orders">Orders</TabsTrigger>
                            <TabsTrigger value="analytics">Analytics</TabsTrigger>
                            <TabsTrigger value="payouts">Payouts</TabsTrigger>
                        </TabsList>
                        <TabsContent value="artworks">
                           <Card>
                                <CardHeader>
                                    <CardTitle>Manage Your Artworks</CardTitle>
                                    <CardDescription>Here is a list of all your submitted artworks and their current status.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <ArtworkTable data={artworks} />
                                </CardContent>
                           </Card>
                        </TabsContent>
                         <TabsContent value="orders">
                           <Card>
                                <CardHeader>
                                    <CardTitle>Your Orders</CardTitle>
                                    <CardDescription>This feature is coming soon.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <p>Track and manage all your sales here.</p>
                                </CardContent>
                           </Card>
                        </TabsContent>
                         <TabsContent value="analytics">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Sales Analytics</CardTitle>
                                    <CardDescription>This feature is coming soon.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <p>View your sales performance and trends.</p>
                                </CardContent>
                           </Card>
                        </TabsContent>
                         <TabsContent value="payouts">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Payouts</CardTitle>
                                    <CardDescription>This feature is coming soon.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <p>Manage your balance and request payouts.</p>
                                </CardContent>
                           </Card>
                        </TabsContent>
                    </Tabs>
                </main>
            </div>
        </AdminGuard>
    )
}
