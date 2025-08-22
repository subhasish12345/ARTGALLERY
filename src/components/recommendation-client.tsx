"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { artRecommendation } from "@/ai/flows/art-recommendation";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Loader2, Wand2 } from "lucide-react";

const recommendationSchema = z.object({
  viewingHistory: z
    .string()
    .min(10, "Please describe your viewing history in a bit more detail."),
  preferences: z
    .string()
    .min(10, "Please describe your preferences in a bit more detail."),
});

type RecommendationFormValues = z.infer<typeof recommendationSchema>;

export function RecommendationClient() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const form = useForm<RecommendationFormValues>({
    resolver: zodResolver(recommendationSchema),
    defaultValues: {
      viewingHistory: "",
      preferences: "",
    },
  });

  async function onSubmit(data: RecommendationFormValues) {
    setLoading(true);
    setResult(null);
    try {
      const response = await artRecommendation(data);
      setResult(response.recommendations);
    } catch (error) {
      console.error(error);
      setResult("An error occurred while fetching recommendations.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Describe Your Taste</CardTitle>
        <CardDescription>
          Tell us about art you've enjoyed and what you're looking for. The more detail, the better the recommendations.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="viewingHistory"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Viewing History</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'I recently saw an exhibition of impressionist paintings and loved Monet's water lilies. I also enjoy the bold colors of Van Gogh.'"
                      rows={4}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="preferences"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Art Preferences</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'I'm looking for a large abstract piece for my living room, preferably with blue and gold tones. I'm drawn to art that feels calm and serene.'"
                      rows={4}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={loading} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Wand2 className="mr-2 h-4 w-4" />
              )}
              Get Recommendations
            </Button>
          </CardFooter>
        </form>
      </Form>
      {result && (
        <Card className="m-6 bg-secondary">
          <CardHeader>
            <CardTitle className="font-headline">Our Suggestions</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap">{result}</p>
          </CardContent>
        </Card>
      )}
    </Card>
  );
}
