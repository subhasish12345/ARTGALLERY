
import { AuthGuard } from "@/components/auth-guard";
import { CreditCard } from "lucide-react";

export default function CheckoutPage() {
  return (
    <AuthGuard>
      <div className="container mx-auto max-w-2xl px-4 py-12">
        <header className="mb-12 text-center">
          <h1 className="font-headline text-5xl font-bold">Checkout</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Complete your purchase
          </p>
        </header>
        <main className="rounded-lg border bg-card p-8 text-center text-card-foreground shadow-sm">
            <CreditCard className="mx-auto h-16 w-16 text-primary" />
            <h2 className="mt-6 font-headline text-2xl">Payment Integration Pending</h2>
            <p className="mt-2 text-muted-foreground">
                This is where the payment form (e.g., Stripe, PayPal) will be. For now, the checkout process ends here.
            </p>
        </main>
      </div>
    </AuthGuard>
  );
}
