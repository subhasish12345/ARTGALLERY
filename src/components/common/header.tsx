
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Palette, LogIn, UserPlus, LogOut, Shield, Upload, ShoppingCart, LayoutDashboard } from "lucide-react";
import { useState, useEffect } from 'react';

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";
import { useCart } from "@/hooks/use-cart";

const navLinks = [
  { href: "/gallery", label: "Gallery" },
  { href: "/recommendations", label: "AI Recommendations" },
];

const ADMIN_EMAIL = "sadmisn@gmail.com";

export function Header() {
  const pathname = usePathname();
  const { user, signOut, loading } = useAuth();
  const { items } = useCart();
  const router = useRouter();
  const [headerClass, setHeaderClass] = useState('sticky top-0 z-50 w-full border-b');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setHeaderClass('sticky top-0 z-50 w-full border-b bg-glass');
    setIsClient(true);
  }, []);

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
  };
  
  const cartItemCount = items.length;
  
  // For now, we'll treat the admin as a seller for UI purposes
  const isSeller = user?.email === ADMIN_EMAIL;

  return (
    <header className={headerClass}>
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Palette className="h-6 w-6 text-primary" />
          <span className="font-bold sm:inline-block font-headline text-lg">
            ArtVista
          </span>
        </Link>
        <nav className="hidden flex-1 items-center space-x-6 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "transition-colors hover:text-primary",
                pathname === link.href ? "text-foreground font-semibold" : "text-foreground/70"
              )}
            >
              {link.label}
            </Link>
          ))}
           {isClient && user && (
            <Link
              href="/upload"
              className={cn(
                "transition-colors hover:text-primary flex items-center",
                pathname === "/upload" ? "text-foreground font-semibold" : "text-foreground/70"
              )}
            >
              <Upload className="mr-2 h-4 w-4" />
              Upload Art
            </Link>
          )}
           {isClient && isSeller && (
             <Link
              href="/seller/dashboard"
              className={cn(
                "transition-colors hover:text-primary flex items-center",
                pathname.startsWith("/seller") ? "text-foreground font-semibold" : "text-foreground/70"
              )}
            >
              <LayoutDashboard className="mr-2 h-4 w-4" />
              Seller Dashboard
            </Link>
          )}
           {isClient && user?.email === ADMIN_EMAIL && (
            <Link
              href="/admin"
              className={cn(
                "transition-colors hover:text-primary flex items-center",
                pathname.startsWith("/admin") ? "text-foreground font-semibold" : "text-foreground/70"
              )}
            >
              <Shield className="mr-2 h-4 w-4" />
              Admin
            </Link>
          )}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2">
             <Button variant="ghost" size="icon" asChild>
                <Link href="/cart">
                    <div className="relative">
                        <ShoppingCart className="h-5 w-5" />
                        {isClient && cartItemCount > 0 && (
                            <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                                {cartItemCount}
                            </span>
                        )}
                    </div>
                    <span className="sr-only">Shopping Cart</span>
                </Link>
            </Button>
          {isClient && (
            loading ? null : user ? (
              <Button variant="ghost" onClick={handleSignOut}>
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            ) : (
              <>
                <Button variant="ghost" asChild>
                  <Link href="/login">
                    <LogIn className="mr-2 h-4 w-4" />
                    Login
                  </Link>
                </Button>
                <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Link href="/signup">
                    <UserPlus className="mr-2 h-4 w-4" />
                    Sign Up
                  </Link>
                </Button>
              </>
            )
          )}
        </div>
      </div>
    </header>
  );
}
