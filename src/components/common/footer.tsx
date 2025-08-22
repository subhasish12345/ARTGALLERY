import { Palette, Twitter, Instagram, Globe } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto flex flex-col items-center justify-between gap-6 px-4 py-8 sm:flex-row">
        <div className="flex items-center space-x-2">
          <Palette className="h-6 w-6 text-accent" />
          <span className="font-bold sm:inline-block font-headline text-lg">
            ArtVista
          </span>
        </div>
        <div className="text-sm text-muted-foreground text-center">
          <p>© {new Date().getFullYear()} ArtVista. All rights reserved.</p>
          <p>Developed by subhasish member of nanaites</p>
        </div>
        <div className="flex items-center space-x-4">
          <Link href="#" aria-label="Twitter">
            <Twitter className="h-5 w-5 text-muted-foreground transition-colors hover:text-foreground" />
          </Link>
          <Link href="#" aria-label="Instagram">
            <Instagram className="h-5 w-5 text-muted-foreground transition-colors hover:text-foreground" />
          </Link>
          <Link href="#" aria-label="Website">
            <Globe className="h-5 w-5 text-muted-foreground transition-colors hover:text-foreground" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
