"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AdminGuard } from "@/components/admin-guard";
import type { Artwork } from "@/lib/types";
import { db } from "@/lib/firebase";
import { collection, getDocs, query, where, doc, updateDoc } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Loader2, X, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdminSubmissionsPage() {
  const [submissions, setSubmissions] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchSubmissions = async () => {
    setLoading(true);
    try {
      const snap = await getDocs(query(collection(db, 'artworks'), where('status', '==', 'pending')) as any);
      const data = snap.docs.map(d => ({ id: d.id, ...(d.data() as any) })) as Artwork[];
      if (data.length === 0) {
        // Fallback to API (mock) so demos still work
        const res = await fetch('/api/submissions?status=pending', { cache: 'no-store' });
        if (res.ok) {
          const json = await res.json();
          setSubmissions(json.submissions as Artwork[]);
          return;
        }
      }
      setSubmissions(data);
    } catch (error) {
      console.error("Failed to fetch submissions:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not fetch artwork submissions.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const handleApprove = async (id: string) => {
    setUpdatingId(id);
    try {
      try {
        await updateDoc(doc(db, 'artworks', id), { status: 'active' } as any);
      } catch {
        const res = await fetch('/api/submissions', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id, action: 'approve' }),
        });
        if (!res.ok) throw new Error('Approve failed');
      }
      toast({
        title: "Success",
        description: "Artwork has been approved and is now live.",
      });
      await fetchSubmissions();
    } catch (error) {
      console.error("Failed to approve artwork:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not approve the artwork.",
      });
    } finally {
      setUpdatingId(null);
    }
  };

  const handleReject = async (id: string) => {
    setUpdatingId(id);
    try {
      try {
        await updateDoc(doc(db, 'artworks', id), { status: 'rejected' } as any);
      } catch {
        const res = await fetch('/api/submissions', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id, action: 'reject' }),
        });
        if (!res.ok) throw new Error('Reject failed');
      }
      toast({
        title: "Artwork Rejected",
        description: "The artwork submission has been rejected.",
      });
      await fetchSubmissions();
    } catch (error) {
      console.error("Failed to reject artwork:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not reject the artwork.",
      });
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <AdminGuard>
      <div className="container mx-auto px-4 py-12">
         <Button asChild variant="outline" size="sm" className="mb-8">
            <Link href="/admin">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Dashboard
            </Link>
        </Button>

        <header className="mb-12 text-center">
          <h1 className="font-headline text-5xl font-bold">Artwork Submissions</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Review and approve new artwork from sellers.
          </p>
        </header>
        
        <main className="mx-auto max-w-4xl">
          {loading ? (
            <div className="flex h-64 items-center justify-center">
              <Loader2 className="h-16 w-16 animate-spin text-primary" />
            </div>
          ) : submissions.length === 0 ? (
            <div className="rounded-lg border bg-card p-8 text-center text-card-foreground shadow-sm">
              <h2 className="font-headline text-2xl">No Pending Submissions</h2>
              <p className="mt-2 text-muted-foreground">
                There are currently no new artworks to review.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {submissions.map((artwork) => (
                <Card key={artwork.id} className="bg-card">
                  <CardHeader>
                    <div className="relative aspect-video w-full">
                       <Image
                        src={artwork.images[0].url}
                        alt={artwork.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        style={{objectFit:"cover"}}
                        className="rounded-md"
                        priority
                        data-ai-hint={artwork.images[0].hint}
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <CardTitle className="font-headline">{artwork.title}</CardTitle>
                    <CardDescription>by {artwork.artistName}</CardDescription>
                    <p className="mt-4 text-sm">{artwork.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                        <Badge variant="secondary">{artwork.medium}</Badge>
                        <Badge variant="secondary">{artwork.style}</Badge>
                        <Badge variant="outline">${artwork.price.toLocaleString()}</Badge>
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-end gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleReject(artwork.id)}
                      disabled={updatingId === artwork.id}
                    >
                      {updatingId === artwork.id ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <X className="mr-2 h-4 w-4" />
                      )}
                      Reject
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => handleApprove(artwork.id)}
                      disabled={updatingId === artwork.id}
                    >
                      {updatingId === artwork.id ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Check className="mr-2 h-4 w-4" />
                      )}
                      Approve
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </main>
      </div>
    </AdminGuard>
  );
}
