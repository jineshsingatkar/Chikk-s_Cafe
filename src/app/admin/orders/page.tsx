import { OrderFeedClient } from '@/components/cafe/OrderFeedClient';
import { initialOrders, menuItems } from '@/lib/data';

export default function AdminOrdersPage() {
  return <OrderFeedClient initialOrders={initialOrders} menuItems={menuItems} />;
}
