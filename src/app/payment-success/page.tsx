"use client";

import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Suspense } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle, Package, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

function SuccessContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const { toast } = useToast();

    const orderId = searchParams.get('orderId');
    const trackingId = searchParams.get('trackingId');

    if (!orderId || !trackingId) {
        // Maybe redirect to home if params are missing
        router.push('/');
        return null;
    }

    const copyToClipboard = async (text: string, label: string) => {
        try {
            if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
                await navigator.clipboard.writeText(text);
            } else {
                const ta = document.createElement('textarea');
                ta.value = text;
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                ta.setAttribute('readonly', 'true');
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                document.body.removeChild(ta);
            }
            toast({ title: 'Copied to Clipboard', description: `${label} has been copied.` });
        } catch (e) {
            // Clipboard API may be blocked by Permissions Policy in embedded previews
            try {
                const ta = document.createElement('textarea');
                ta.value = text;
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                ta.setAttribute('readonly', 'true');
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                document.body.removeChild(ta);
                toast({ title: 'Copied to Clipboard', description: `${label} has been copied.` });
            } catch {
                toast({
                    variant: 'destructive',
                    title: 'Copy blocked',
                    description: 'Your browser or this page blocks clipboard access. Select and copy manually.',
                });
            }
        }
    };

    return (
        <div className="container mx-auto max-w-2xl px-4 py-12">
            <Card className="text-center">
                <CardHeader>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                        <CheckCircle className="h-10 w-10 text-green-600" />
                    </div>
                    <CardTitle className="mt-4 font-headline text-3xl">Payment Successful!</CardTitle>
                    <CardDescription className="mt-2 text-lg text-muted-foreground">
                        Thank you for your purchase. Your order has been placed.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="rounded-lg border bg-muted p-4 space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="font-semibold text-muted-foreground">Order ID</span>
                             <div className="flex items-center gap-2">
                                <span className="font-mono text-accent">{orderId}</span>
                                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => copyToClipboard(orderId, 'Order ID')}>
                                    <Copy className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="font-semibold text-muted-foreground">Tracking ID</span>
                             <div className="flex items-center gap-2">
                                <span className="font-mono text-accent">{trackingId}</span>
                                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => copyToClipboard(trackingId, 'Tracking ID')}>
                                    <Copy className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-center gap-4">
                        <Button asChild>
                            <Link href="/gallery">Continue Shopping</Link>
                        </Button>
                        <Button asChild variant="outline">
                            <Link href="/orders">
                                <Package className="mr-2 h-4 w-4" />
                                View Order History
                            </Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}


export default function PaymentSuccessPage() {
    return (
        <Suspense fallback={<div>Loading order details...</div>}>
            <SuccessContent />
        </Suspense>
    )
}
