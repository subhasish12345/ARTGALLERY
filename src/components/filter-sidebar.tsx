"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Filter } from 'lucide-react';

export function FilterSidebar() {
  const [priceRange, setPriceRange] = useState([0, 50000]);

  return (
    <Card className="sticky top-20">
      <CardHeader>
        <CardTitle className="flex items-center font-headline text-2xl">
          <Filter className="mr-2 h-5 w-5" />
          Filters
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="medium">Medium</Label>
          <Select>
            <SelectTrigger id="medium">
              <SelectValue placeholder="All Mediums" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="oil">Oil on Canvas</SelectItem>
              <SelectItem value="sculpture">Sculpture</SelectItem>
              <SelectItem value="photo">Photography</SelectItem>
              <SelectItem value="acrylic">Acrylic on Canvas</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="style">Style</Label>
          <Select>
            <SelectTrigger id="style">
              <SelectValue placeholder="All Styles" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="abstract">Abstract</SelectItem>
              <SelectItem value="impressionism">Impressionism</SelectItem>
              <SelectItem value="surrealism">Surrealism</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Price Range</Label>
          <Slider
            min={0}
            max={50000}
            step={100}
            value={priceRange}
            onValueChange={setPriceRange}
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>${priceRange[0].toLocaleString()}</span>
            <span>${priceRange[1].toLocaleString()}</span>
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="date">Creation Year</Label>
          <Input id="date" type="number" placeholder="e.g., 2023" />
        </div>
        <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Apply Filters</Button>
      </CardContent>
    </Card>
  );
}
