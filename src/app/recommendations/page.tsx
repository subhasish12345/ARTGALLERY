import { RecommendationClient } from "@/components/recommendation-client";

export default function RecommendationsPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-12">
      <header className="mb-12 text-center">
        <h1 className="font-headline text-5xl font-bold">AI Art Recommendations</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Let our AI curator suggest artworks tailored to your taste.
        </p>
      </header>
      <main>
        <RecommendationClient />
      </main>
    </div>
  );
}
