import { AdminGuard } from "@/components/admin-guard";
import { AddArtworkForm } from "@/components/add-artwork-form";

export default function AdminPage() {
  return (
    <AdminGuard>
      <div className="container mx-auto px-4 py-12">
        <header className="mb-12 text-center">
          <h1 className="font-headline text-5xl font-bold">Admin Panel</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Manage your art gallery content.
          </p>
        </header>
        <main className="mx-auto max-w-2xl">
            <AddArtworkForm />
        </main>
      </div>
    </AdminGuard>
  );
}
