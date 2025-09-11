
"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, Suspense } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { AuthGuard } from "@/components/auth-guard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { CreditCard, Loader2 } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { createOrder } from "@/lib/data";

const paymentSchema = z.object({
  name: z.string().min(1, "Name on card is required"),
  cardNumber: z.string().length(16, "Card number must be 16 digits"),
  expiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Invalid expiry date (MM/YY)"),
  cvv: z.string().length(3, "CVV must be 3 digits"),
});

type PaymentFormValues = z.infer<typeof paymentSchema>;

function CheckoutForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useAuth();
  const { clearCart } = useCart();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const itemsString = searchParams.get('items');
  const totalString = searchParams.get('total');
  
  const items = itemsString ? JSON.parse(itemsString) : [];
  const total = totalString ? parseFloat(totalString) : 0;

  const form = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentSchema),
    defaultValues: { name: "", cardNumber: "", expiry: "", cvv: "" },
  });

  const onSubmit = async (data: PaymentFormValues) => {
    if (!user) {
        toast({ variant: "destructive", title: "Authentication Error", description: "You must be logged in to place an order." });
        return;
    }
    
    setLoading(true);

    // Simulate payment processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    try {
        const order = await createOrder(user.uid, items, total);
        
        toast({ title: "Payment Successful!", description: "Your order has been placed." });
        
        clearCart();

        // Redirect to a success page with order details
        router.push(`/payment-success?orderId=${order.orderId}&trackingId=${order.trackingId}`);

    } catch (error) {
        console.error("Failed to create order:", error);
        toast({ variant: "destructive", title: "Order Failed", description: "Could not place your order. Please try again." });
    } finally {
        setLoading(false);
    }
  };

  return (
      <div className="container mx-auto max-w-4xl px-4 py-12">
        <header className="mb-12 text-center">
          <h1 className="font-headline text-5xl font-bold">Checkout</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Complete your purchase securely.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
            <div className="md:col-span-1">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 font-headline">
                            <CreditCard /> Payment Details
                        </CardTitle>
                        <CardDescription>Enter your card information. This is a simulation.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                                <FormField control={form.control} name="name" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Name on Card</FormLabel>
                                        <FormControl><Input placeholder="John Doe" {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                                <FormField control={form.control} name="cardNumber" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Card Number</FormLabel>
                                        <FormControl><Input placeholder="0000 0000 0000 0000" {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                                <div className="flex gap-4">
                                    <FormField control={form.control} name="expiry" render={({ field }) => (
                                        <FormItem className="flex-1">
                                            <FormLabel>Expiry Date</FormLabel>
                                            <FormControl><Input placeholder="MM/YY" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="cvv" render={({ field }) => (
                                        <FormItem className="flex-1">
                                            <FormLabel>CVV</FormLabel>
                                            <FormControl><Input placeholder="123" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                </div>
                                <Button type="submit" disabled={loading} className="w-full" size="lg">
                                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    {loading ? "Processing..." : `Pay $${total.toLocaleString()}`}
                                </Button>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
            </div>
             <div className="md:col-span-1">
                <Card className="sticky top-24">
                    <CardHeader>
                        <CardTitle className="font-headline">Order Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {items.map((item: any) => (
                             <div key={item.id} className="flex justify-between items-center">
                                <span>{item.title}</span>
                                <span>${item.price.toLocaleString()}</span>
                            </div>
                        ))}
                        <Separator />
                         <div className="flex justify-between font-bold text-lg">
                            <span>Total</span>
                            <span>${total.toLocaleString()}</span>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
      </div>
  );
}


export default function CheckoutPage() {
    return (
        <AuthGuard>
            <Suspense fallback={<div>Loading...</div>}>
                <CheckoutForm />
            </Suspense>
        </AuthGuard>
    )
}
