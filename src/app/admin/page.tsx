import { AdminGuard } from "@/components/admin-guard";

export default function AdminPage() {
  return (
    <AdminGuard>
      <div className="container mx-auto px-4 py-12">
        <header className="mb-12 text-center">
          <h1 className="font-headline text-5xl font-bold">Admin Panel</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Artwork submissions will be reviewed here.
          </p>
        </header>
        <main className="mx-auto max-w-2xl">
           <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-8 text-center">
              <h2 className="font-headline text-2xl mb-4">Submissions Review</h2>
              <p className="text-muted-foreground">
                This is where you will approve or reject artwork submitted by sellers. This functionality will be built in the next step.
              </p>
            </div>
        </main>
      </div>
    </AdminGuard>
  );
}
