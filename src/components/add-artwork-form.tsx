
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
import { submitArtwork } from "@/lib/data";
import { Loader2, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";

const artworkSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  price: z.coerce.number().min(0, "Price must be a positive number"),
  imageUrl: z.string().url("Please enter a valid image URL"),
  medium: z.string().min(1, "Medium is required"),
  style: z.string().min(1, "Style is required"),
  dimensions: z.string().min(1, "Dimensions are required"),
  year: z.coerce.number().min(1000, "Enter a valid year"),
});

type ArtworkFormValues = z.infer<typeof artworkSchema>;

export function AddArtworkForm() {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();

  const form = useForm<ArtworkFormValues>({
    resolver: zodResolver(artworkSchema),
    defaultValues: {
      title: "",
      description: "",
      price: 0,
      imageUrl: "",
      medium: "Oil on Canvas",
      style: "Abstract",
      dimensions: "24x36in",
      year: new Date().getFullYear(),
    },
  });

  async function onSubmit(data: ArtworkFormValues) {
    if (!user || !user.displayName) {
        toast({
            variant: "destructive",
            title: "Authentication Error",
            description: "You must be logged in and have a display name to submit artwork.",
        });
        return;
    }

    setLoading(true);
    try {
      await submitArtwork({
        // TODO: This should be dynamically set based on the logged-in user's profile
        // For now, we hardcode it to match the admin/seller mock data
        sellerId: '5', 
        artistName: user.displayName, // Using user's display name
        title: data.title,
        description: data.description,
        price: data.price,
        images: [{ url: data.imageUrl, hint: data.title.toLowerCase().split(" ").slice(0,2).join(" ") }],
        medium: data.medium,
        style: data.style,
        dimensions: data.dimensions,
        year: data.year,
        currency: 'USD',
        inventoryCount: 1,
        tags: [data.medium, data.style],
      });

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
        <CardTitle className="font-headline text-2xl">Artwork Details</CardTitle>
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
             <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
               <FormField
                control={form.control}
                name="medium"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Medium</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Oil on Canvas" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="style"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Style</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Abstract" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <FormField
                    control={form.control}
                    name="price"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Price (USD)</FormLabel>
                        <FormControl>
                            <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                <FormField
                    control={form.control}
                    name="dimensions"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Dimensions</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., 24x36in" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                <FormField
                    control={form.control}
                    name="year"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Year</FormLabel>
                        <FormControl>
                            <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
            </div>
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
