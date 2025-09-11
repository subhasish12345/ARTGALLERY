
"use client";

import Link from 'next/link';
import { AdminGuard } from "@/components/admin-guard";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from '@/components/ui/button';
import { ArrowUpRight, DollarSign, Users, ShoppingBag, Send, Shield } from 'lucide-react';
import { useEffect, useState } from 'react';


const recentSales = [
    { id: '1', customer: 'Olivia Martin', email: 'olivia.martin@email.com', amount: '1,999.00'},
    { id: '2', customer: 'Jackson Lee', email: 'jackson.lee@email.com', amount: '39.00'},
    { id: '3', customer: 'Isabella Nguyen', email: 'isabella.nguyen@email.com', amount: '299.00'},
    { id: '4', customer: 'William Kim', email: 'will@email.com', amount: '99.00'},
    { id: '5', customer: 'Sofia Davis', email: 'sofia.davis@email.com', amount: '39.00'},
]

export default function AdminDashboardPage() {
    const [salesData, setSalesData] = useState<any[]>([]);

    useEffect(() => {
        // Generate random data on the client side to avoid hydration errors
        const data = [
            { month: 'Jan', total: Math.floor(Math.random() * 5000) + 1000 },
            { month: 'Feb', total: Math.floor(Math.random() * 5000) + 1000 },
            { month: 'Mar', total: Math.floor(Math.random() * 5000) + 1000 },
            { month: 'Apr', total: Math.floor(Math.random() * 5000) + 1000 },
            { month: 'May', total: Math.floor(Math.random() * 5000) + 1000 },
            { month: 'Jun', total: Math.floor(Math.random() * 5000) + 1000 },
        ];
        setSalesData(data);
    }, []);


  return (
    <AdminGuard>
      <div className="flex min-h-screen w-full flex-col bg-muted/40">
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
            <div className='flex items-center justify-between'>
                 <h1 className='font-headline text-3xl font-bold flex items-center gap-2'><Shield /> Admin Dashboard</h1>
                 <div className="flex items-center gap-2">
                    <Button asChild>
                        <Link href="/admin/users">Manage Users</Link>
                    </Button>
                    <Button asChild variant="outline">
                        <Link href="/admin/submissions">Review Submissions</Link>
                    </Button>
                 </div>
            </div>
          <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Revenue
                </CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$45,231.89</div>
                <p className="text-xs text-muted-foreground">
                  +20.1% from last month
                </p>
              </CardContent>
            </Card>
             <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Sales</CardTitle>
                <ShoppingBag className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+12,234</div>
                <p className="text-xs text-muted-foreground">
                  +19% from last month
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Sellers</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+573</div>
                <p className="text-xs text-muted-foreground">
                  +201 since last hour
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Pending Submissions
                </CardTitle>
                <Send className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                 <p className="text-xs text-muted-foreground">
                  <Link href="/admin/submissions" className='underline hover:text-primary'>Review submissions</Link>
                </p>
              </CardContent>
            </Card>
          </div>
          <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
            <Card className="xl:col-span-2">
              <CardHeader>
                <CardTitle>Sales Overview</CardTitle>
                <CardDescription>
                  An overview of sales activity for the last 6 months.
                </CardDescription>
              </CardHeader>
              <CardContent>
                 <ResponsiveContainer width="100%" height={350}>
                     <BarChart data={salesData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                        <Tooltip cursor={{fill: 'hsl(var(--muted))'}} />
                        <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                 </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center">
                <div className="grid gap-2">
                    <CardTitle>Recent Sales</CardTitle>
                    <CardDescription>
                        You made 265 sales this month.
                    </CardDescription>
                </div>
                 <Button asChild size="sm" className="ml-auto gap-1">
                  <Link href="#">
                    View All
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardHeader>
              <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Customer</TableHead>
                            <TableHead className='text-right'>Amount</TableHead>
                        </TableRow>
                    </TableHeader>
                  <TableBody>
                   {recentSales.map(sale => (
                     <TableRow key={sale.id}>
                      <TableCell>
                        <div className="font-medium">{sale.customer}</div>
                        <div className="text-sm text-muted-foreground">
                          {sale.email}
                        </div>
                      </TableCell>
                      <TableCell className='text-right'>${sale.amount}</TableCell>
                    </TableRow>
                   ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </AdminGuard>
  );
}
