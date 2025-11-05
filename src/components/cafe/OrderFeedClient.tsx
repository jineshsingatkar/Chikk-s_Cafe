"use client";

import { useEffect, useState } from 'react';
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from '@/hooks/use-toast';
import type { Order, OrderStatus, MenuItem } from '@/lib/data';
import { formatDistanceToNow } from 'date-fns';

type OrderFeedClientProps = {
  initialOrders: Order[];
  menuItems: MenuItem[];
};

const statusColors: Record<OrderStatus, string> = {
  'New': 'bg-blue-500',
  'Preparing': 'bg-orange-500',
  'Ready': 'bg-green-500',
  'Paid': 'bg-gray-500',
};

export function OrderFeedClient({ initialOrders, menuItems }: OrderFeedClientProps) {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const { toast } = useToast();

  useEffect(() => {
    const interval = setInterval(() => {
      const newOrder: Order = {
        id: `ord${Date.now()}`,
        timestamp: new Date(),
        tableCode: `T${Math.floor(Math.random() * 10) + 1}`,
        totalAmount: 0,
        items: [],
        status: 'New',
      };

      const randomItem = menuItems[Math.floor(Math.random() * menuItems.length)];
      newOrder.items.push({ id: randomItem.id, name: randomItem.name, quantity: 1, price: randomItem.price });
      newOrder.totalAmount = randomItem.price;

      setOrders(prevOrders => [newOrder, ...prevOrders]);
      
      toast({
        title: `New Order from ${newOrder.tableCode}!`,
        description: `${newOrder.items.map(i => i.name).join(', ')} - $${newOrder.totalAmount.toFixed(2)}`,
        variant: 'default',
      });
    }, 15000); // Simulate new order every 15 seconds

    return () => clearInterval(interval);
  }, [toast, menuItems]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Real-time Order Feed</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Table</TableHead>
              <TableHead>Time</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead>Items</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id} className={order.status === 'New' ? 'bg-primary/10' : ''}>
                <TableCell className="font-medium">{order.id.slice(-6)}</TableCell>
                <TableCell>{order.tableCode}</TableCell>
                <TableCell>{formatDistanceToNow(order.timestamp, { addSuffix: true })}</TableCell>
                <TableCell>
                  <Badge variant="default" className={`${statusColors[order.status]} hover:${statusColors[order.status]}`}>
                    {order.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">${order.totalAmount.toFixed(2)}</TableCell>
                <TableCell>{order.items.map(item => `${item.name} (x${item.quantity})`).join(', ')}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
