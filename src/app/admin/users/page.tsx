
"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AdminGuard } from "@/components/admin-guard";
import { getArtists } from '@/lib/data';
import type { Artist } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MoreHorizontal, ArrowLeft, Loader2 } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

export default function AdminUsersPage() {
    const [users, setUsers] = useState<Artist[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            setLoading(true);
            const fetchedUsers = await getArtists();
            setUsers(fetchedUsers);
            setLoading(false);
        };
        fetchUsers();
    }, []);

    const getKycStatusVariant = (status: string) => {
        switch (status) {
            case 'approved': return 'default';
            case 'pending': return 'secondary';
            case 'rejected': return 'destructive';
            default: return 'outline';
        }
    };

    return (
        <AdminGuard>
            <div className="container mx-auto px-4 py-12">
                 <Button asChild variant="outline" size="sm" className="mb-8">
                    <Link href="/admin">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Dashboard
                    </Link>
                </Button>
                <Card>
                    <CardHeader>
                        <CardTitle className='font-headline'>User Management</CardTitle>
                        <CardDescription>View and manage all registered artists and buyers.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="flex h-64 items-center justify-center">
                                <Loader2 className="h-16 w-16 animate-spin text-primary" />
                            </div>
                        ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Artist</TableHead>
                                    <TableHead>Email</TableHead>
                                    <TableHead>KYC Status</TableHead>
                                    <TableHead>Verified</TableHead>
                                    <TableHead>Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {users.map(user => (
                                    <TableRow key={user.id}>
                                        <TableCell className="flex items-center gap-4">
                                            <Avatar>
                                                <AvatarImage src={user.imageUrl} alt={user.name} data-ai-hint={user.imageHint} />
                                                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <div className="font-medium">{user.name}</div>
                                        </TableCell>
                                        <TableCell>
                                            <a href={`mailto:${user.userId}`} className='hover:underline'>{user.userId}</a>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={getKycStatusVariant(user.kycStatus)}>
                                                {user.kycStatus}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                             <Badge variant={user.verified ? 'default' : 'secondary'}>
                                                {user.verified ? "Yes" : "No"}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" className="h-8 w-8 p-0">
                                                        <span className="sr-only">Open menu</span>
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                    <DropdownMenuItem>Promote to Seller</DropdownMenuItem>
                                                    <DropdownMenuItem>Suspend Account</DropdownMenuItem>
                                                    <DropdownMenuItem className="text-destructive">Ban Permanently</DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AdminGuard>
    )
}
