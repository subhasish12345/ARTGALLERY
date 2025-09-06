
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { addArtwork } from "@/lib/data";
import { Loader2, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const artworkSchema = z.object({
  title: z.string().min(1, "Title is required"),
  artistName: z.string().min(1, "Artist name is required"),
  description: z.string().min(1, "Description is required"),
  price: z.coerce.number().min(0, "Price must be a positive number"),
  imageUrl: z.string().url("Please enter a valid image URL"),
});

type ArtworkFormValues = z.infer<typeof artworkSchema>;

export function AddArtworkForm() {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<ArtworkFormValues>({
    resolver: zodResolver(artworkSchema),
    defaultValues: {
      title: "",
      artistName: "",
      description: "",
      price: 0,
      imageUrl: "",
    },
  });

  async function onSubmit(data: ArtworkFormValues) {
    setLoading(true);
    try {
      // In a real application, this would send the data to a backend for approval.
      // For now, we simulate this by logging it and showing a success message.
      console.log("Artwork submitted for review:", data);
      
      // We are not adding the artwork directly anymore.
      // await addArtwork({ ... });

      toast({
        title: "Submission Received!",
        description: "Your artwork has been submitted for review by our admin team.",
      });
      
      form.reset();

    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: "Could not submit your artwork. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="bg-glass">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Submit Your Artwork</CardTitle>
        <CardDescription>
          Fill out the form below to submit your art for review.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Artwork Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 'Starry Night'" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="artistName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Artist Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 'Vincent van Gogh'" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="A brief description of the artwork..."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="price"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Price ($)</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="imageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Image URL</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="https://example.com/image.png"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={loading} className="w-full bg-primary hover:bg-primary/90">
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Send className="mr-2 h-4 w-4" />
              )}
              Submit for Review
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
