import { AddArtworkForm } from "@/components/add-artwork-form";
import { AuthGuard } from "@/components/auth-guard";

export default function UploadPage() {
  return (
    <AuthGuard>
      <div className="container mx-auto px-4 py-12">
        <header className="mb-12 text-center">
          <h1 className="font-headline text-5xl font-bold">Submit Your Art</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Share your creation with the ArtVista community.
          </p>
        </header>
        <main className="mx-auto max-w-2xl">
            <AddArtworkForm />
        </main>
      </div>
    </AuthGuard>
  );
}
