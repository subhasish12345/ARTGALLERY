
"use client";

import Image from 'next/image';
import type { Artwork } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

interface ArtworkTableProps {
  data: Artwork[];
}

export function ArtworkTable({ data }: ArtworkTableProps) {
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'active': return 'default';
      case 'pending': return 'secondary';
      case 'rejected': return 'destructive';
      case 'sold': return 'outline';
      default: return 'outline';
    }
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Artwork</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Price</TableHead>
          <TableHead>Submitted</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.length === 0 ? (
          <TableRow>
            <TableCell colSpan={4} className="h-24 text-center">
              You have not submitted any artwork yet.
            </TableCell>
          </TableRow>
        ) : (
          data.map((artwork) => (
            <TableRow key={artwork.id}>
              <TableCell className="flex items-center gap-4">
                <div className="relative h-16 w-16 flex-shrink-0">
                    <Image
                        src={artwork.images[0].url}
                        alt={artwork.title}
                        fill
                        style={{objectFit:"cover"}}
                        className="rounded-md"
                        data-ai-hint={artwork.images[0].hint}
                    />
                </div>
                <div className="font-medium">{artwork.title}</div>
              </TableCell>
              <TableCell>
                <Badge variant={getStatusVariant(artwork.status)}>
                  {artwork.status}
                </Badge>
              </TableCell>
              <TableCell>${artwork.price.toLocaleString()}</TableCell>
              <TableCell>{format(new Date(artwork.createdAt), 'MMM dd, yyyy')}</TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}
