import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Coffee } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-background">
      <div className="flex flex-col items-center justify-center space-y-8 text-center">
        <Card className="w-full max-w-md shadow-2xl">
          <CardHeader>
            <div className="flex flex-col items-center space-y-4">
              <div className="p-3 bg-primary rounded-full">
                <Coffee className="h-10 w-10 text-primary-foreground" />
              </div>
              <CardTitle className="text-4xl font-bold tracking-tighter font-headline">
                Welcome to Chikk's Cafe
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground">
              Choose your portal to get started. Manage the cafe operations or view the menu as a customer.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="flex-1">
                <Link href="/admin">Admin POS</Link>
              </Button>
              <Button asChild variant="secondary" size="lg" className="flex-1">
                <Link href="/order?table=T1">Customer Menu</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
