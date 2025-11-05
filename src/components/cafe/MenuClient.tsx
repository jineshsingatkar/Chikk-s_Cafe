"use client";

import Image from 'next/image';
import { Upload } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { MenuItem } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

type MenuClientProps = {
  menuItems: MenuItem[];
};

export function MenuClient({ menuItems }: MenuClientProps) {
  const { toast } = useToast();

  const handleImportClick = () => {
    toast({
      title: "Feature not implemented",
      description: "CSV import functionality is a backend feature and is not yet available in this UI demo.",
    });
  };

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle>Menu Items</CardTitle>
        <Button onClick={handleImportClick}>
          <Upload className="mr-2 h-4 w-4" />
          Import from CSV
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Image</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Description</TableHead>
              <TableHead className="text-right">Price</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {menuItems.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  <Image
                    src={item.image.imageUrl}
                    alt={item.name}
                    width={64}
                    height={48}
                    className="rounded-md object-cover"
                    data-ai-hint={item.image.imageHint}
                  />
                </TableCell>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell>{item.category}</TableCell>
                <TableCell className="max-w-xs truncate">{item.description}</TableCell>
                <TableCell className="text-right">₹{item.price.toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
