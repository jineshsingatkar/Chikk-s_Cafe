"use client";

import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter } from '@/components/ui/sheet';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Separator } from '@/components/ui/separator';
import { PlusCircle, MinusCircle, ShoppingCart, Trash2 } from 'lucide-react';
import type { MenuItem, OrderItem } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

type CustomerMenuClientProps = {
  menuItems: MenuItem[];
};

export function CustomerMenuClient({ menuItems }: CustomerMenuClientProps) {
  const searchParams = useSearchParams();
  const tableCode = searchParams.get('table') || 'Unknown';
  const { toast } = useToast();

  const [cart, setCart] = useState<OrderItem[]>([]);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const addToCart = (item: MenuItem) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((cartItem) => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map((cartItem) =>
          cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
        );
      }
      return [...prevCart, { id: item.id, name: item.name, price: item.price, quantity: 1 }];
    });
  };

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      setCart((prevCart) => prevCart.filter((item) => item.id !== itemId));
    } else {
      setCart((prevCart) =>
        prevCart.map((item) => (item.id === itemId ? { ...item, quantity: newQuantity } : item))
      );
    }
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const placeOrder = () => {
    setIsPlacingOrder(true);
    const orderPayload = {
      tableCode,
      items: cart,
      totalAmount: totalPrice,
      status: 'New',
      timestamp: new Date().toISOString(),
    };
    
    // In a real app, this would send data to Firebase Firestore
    console.log("Placing Order:", orderPayload);

    setTimeout(() => {
      toast({
        title: "Order Placed!",
        description: `Your order for table ${tableCode} has been sent to the kitchen.`,
      });
      setCart([]);
      setIsPlacingOrder(false);
    }, 1500);
  };
  
  const categories = Array.from(new Set(menuItems.map(item => item.category)));

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <h1 className="text-xl font-bold font-headline">Chikk's Cafe <span className="text-base font-normal text-muted-foreground">(Table: {tableCode})</span></h1>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{totalItems}</span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Your Order</SheetTitle>
              </SheetHeader>
              {cart.length > 0 ? (
                <div className="flex h-full flex-col">
                  <div className="flex-1 overflow-y-auto pr-4">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Item</TableHead>
                          <TableHead>Qty</TableHead>
                          <TableHead className="text-right">Total</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {cart.map(item => (
                          <TableRow key={item.id}>
                            <TableCell className="font-medium">{item.name}</TableCell>
                            <TableCell className="flex items-center gap-2">
                              <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => updateQuantity(item.id, item.quantity - 1)}><MinusCircle className="h-4 w-4" /></Button>
                              <span>{item.quantity}</span>
                              <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => updateQuantity(item.id, item.quantity + 1)}><PlusCircle className="h-4 w-4" /></Button>
                            </TableCell>
                            <TableCell className="text-right">${(item.price * item.quantity).toFixed(2)}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                  <SheetFooter className="mt-auto border-t pt-4">
                    <div className="flex w-full flex-col gap-4">
                      <div className="flex justify-between text-lg font-semibold">
                        <span>Total:</span>
                        <span>${totalPrice.toFixed(2)}</span>
                      </div>
                      <Button size="lg" onClick={placeOrder} disabled={isPlacingOrder}>
                        {isPlacingOrder ? "Placing Order..." : "Place Order"}
                      </Button>
                      <Button variant="outline" onClick={() => setCart([])}><Trash2 className="mr-2 h-4 w-4"/>Clear Cart</Button>
                    </div>
                  </SheetFooter>
                </div>
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <ShoppingCart className="h-16 w-16 text-muted-foreground" />
                  <h3 className="text-xl font-semibold">Your cart is empty</h3>
                  <p className="text-muted-foreground">Add items from the menu to get started.</p>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main className="container mx-auto p-4 md:p-6">
        {categories.map(category => (
          <div key={category} className="mb-8">
            <h2 className="text-3xl font-bold tracking-tight mb-4">{category}</h2>
            <Separator className="mb-6"/>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {menuItems.filter(item => item.category === category).map(item => (
                <Card key={item.id} className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
                  <CardHeader className="p-0">
                    <Image
                      src={item.image.imageUrl}
                      alt={item.name}
                      width={400}
                      height={300}
                      className="w-full h-48 object-cover"
                      data-ai-hint={item.image.imageHint}
                    />
                  </CardHeader>
                  <CardContent className="p-4 flex-grow">
                    <CardTitle className="mb-1">{item.name}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardContent>
                  <CardFooter className="p-4 flex justify-between items-center">
                    <p className="text-xl font-bold text-primary">${item.price.toFixed(2)}</p>
                    <Button onClick={() => addToCart(item)}>
                      <PlusCircle className="mr-2 h-4 w-4" /> Add to Cart
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
