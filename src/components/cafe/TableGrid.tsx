"use client";

import { useState } from 'react';
import Image from 'next/image';
import { QrCode, Wifi, WifiOff, BellRing } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import type { Table, TableStatus } from '@/lib/data';
import type { ImagePlaceholder } from '@/lib/placeholder-images';

type TableGridProps = {
  tables: Table[];
  qrCodeImage: ImagePlaceholder;
};

const statusConfig: Record<TableStatus, {
  icon: React.ElementType;
  variant: 'secondary' | 'default' | 'destructive';
  className: string;
}> = {
  'Available': { icon: Wifi, variant: 'secondary', className: 'text-green-500' },
  'Occupied': { icon: WifiOff, variant: 'default', className: 'text-orange-500' },
  'Needs Service': { icon: BellRing, variant: 'destructive', className: 'text-red-500' }
};

export function TableGrid({ tables, qrCodeImage }: TableGridProps) {
  const [origin, setOrigin] = useState('');

  useState(() => {
    setOrigin(window.location.origin);
  });

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
      {tables.map((table) => {
        const config = statusConfig[table.status];
        const Icon = config.icon;
        const orderUrl = `${origin}/order?table=${table.code}`;

        return (
          <Card key={table.id} className="flex flex-col">
            <CardHeader className="flex-row items-center justify-between pb-2">
              <CardTitle className="text-2xl font-bold">{table.code}</CardTitle>
              <Icon className={`h-6 w-6 ${config.className}`} />
            </CardHeader>
            <CardContent className="flex-grow">
              <Badge variant={config.variant}>{table.status}</Badge>
            </CardContent>
            <CardFooter>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="w-full">
                    <QrCode className="mr-2 h-4 w-4" />
                    Generate QR Code
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>QR Code for {table.code}</DialogTitle>
                    <DialogDescription>
                      Customers can scan this code to access the menu and place an order.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="flex flex-col items-center justify-center space-y-4 py-4">
                    <Image
                      src={qrCodeImage.imageUrl}
                      alt={qrCodeImage.description}
                      data-ai-hint={qrCodeImage.imageHint}
                      width={256}
                      height={256}
                      className="rounded-lg"
                    />
                    <p className="text-sm text-muted-foreground break-all">{orderUrl}</p>
                  </div>
                </DialogContent>
              </Dialog>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}
