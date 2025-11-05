import { Suspense } from 'react';
import { CustomerMenuClient } from '@/components/cafe/CustomerMenuClient';
import { menuItems } from '@/lib/data';

export default function CustomerOrderPage() {
  return (
    <Suspense fallback={<div>Loading menu...</div>}>
      <CustomerMenuClient menuItems={menuItems} />
    </Suspense>
  );
}
